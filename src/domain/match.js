// A match is its setup plus a list of events. Everything else is worked out by
// replaying them, which makes undo and saving trivial.
import { SCORING_DARTS, valueOf } from "./darts";
import { canFinish } from "./outs";
import { DARTS_PER_TURN, MAX_SCORE, throwDart } from "./rules";

export const START_SCORE = MAX_SCORE;
export const FIRST_TO = [1, 2, 3, 5];

export const EVENT = {
  dart: "dart", // { dart, point }
  total: "total", // { points, used }: what the rest of the turn came to
  nextLeg: "nextLeg",
};

export const RESULT = {
  scored: "scored",
  bust: "bust",
  out: "out",
};

const other = (player, count) => (player + 1) % count;
const updateAt = (list, index, update) =>
  list.map((item, i) => (i === index ? update(item) : item));

const newLeg = (count, starter) => ({
  starter,
  current: starter,
  scores: Array(count).fill(START_SCORE),
  // Darts used, and how many it took to reach a finish
  leg: Array(count).fill({ darts: 0, toFinish: null }),
  turnStart: START_SCORE,
  darts: DARTS_PER_TURN,
  thrown: [],
  legWinner: null,
});

export const createMatch = ({ players, firstTo }) => ({
  ...newLeg(players.length, 0),
  firstTo,
  legsWon: Array(players.length).fill(0),
  totals: Array(players.length).fill({ points: 0, darts: 0 }),
  winner: null,
  lastTurn: null,
});

// A bust scores nothing but still costs all three darts.
const endTurn = (match, { left, result, used = DARTS_PER_TURN, thrown }) => {
  const { current, turnStart } = match;
  const count = match.scores.length;
  const points = turnStart - left;
  const out = result === RESULT.out;

  const leg = updateAt(match.leg, current, ({ darts, toFinish }) => ({
    darts: darts + used,
    toFinish: toFinish ?? (out || canFinish(left, DARTS_PER_TURN) ? darts + used : null),
  }));
  const scores = updateAt(match.scores, current, () => left);
  const ended = {
    ...match,
    leg,
    scores,
    totals: updateAt(match.totals, current, (total) => ({
      points: total.points + points,
      darts: total.darts + used,
    })),
    lastTurn: { player: current, points, left, result },
    thrown,
  };

  if (out) {
    const legsWon = updateAt(match.legsWon, current, (won) => won + 1);
    return {
      ...ended,
      legsWon,
      darts: 0,
      legWinner: current,
      winner: legsWon[current] >= match.firstTo ? current : null,
    };
  }

  const next = other(current, count);
  return { ...ended, current: next, turnStart: scores[next], darts: DARTS_PER_TURN, thrown: [] };
};

const landDart = (match, { dart, point }) => {
  const { current, darts, turnStart } = match;
  const { left, finished, bust } = throwDart(match.scores[current], dart);
  const number = DARTS_PER_TURN - darts + 1;
  const thrown = [...match.thrown, { dart, point, number }];

  if (finished) return endTurn(match, { left: 0, result: RESULT.out, used: number, thrown });
  if (bust) return endTurn(match, { left: turnStart, result: RESULT.bust, thrown });
  if (darts === 1) return endTurn(match, { left, result: RESULT.scored, thrown });

  return {
    ...match,
    scores: updateAt(match.scores, current, () => left),
    darts: darts - 1,
    thrown,
  };
};

const DART_VALUES = [...new Set([0, ...SCORING_DARTS.map(valueOf)])];

// POSSIBLE[n] holds every total that n darts can make.
const POSSIBLE = [new Set([0])];
for (let count = 1; count <= DARTS_PER_TURN; count++) {
  POSSIBLE[count] = new Set(
    [...POSSIBLE[count - 1]].flatMap((sum) => DART_VALUES.map((value) => sum + value))
  );
}

/** What typing a total for the rest of the turn would mean. */
export const readTotal = ({ scores, current, darts }, points) => {
  if (!Number.isInteger(points) || !POSSIBLE[darts].has(points)) return null;

  const score = scores[current];
  const left = score - points;

  if (left === 0 && canFinish(score, darts)) {
    // How many of the darts it could have taken
    const outIn = Array.from({ length: darts }, (_, i) => i + 1).filter((used) =>
      canFinish(score, used)
    );
    return { result: RESULT.out, left, outIn };
  }
  return { result: left < 2 ? RESULT.bust : RESULT.scored, left };
};

const addTotal = (match, { points, used }) => {
  const read = readTotal(match, points);
  if (!read) return match;

  const { result, left } = read;
  const before = DARTS_PER_TURN - match.darts;
  const { thrown } = match;

  if (result === RESULT.bust) return endTurn(match, { left: match.turnStart, result, thrown });
  if (result === RESULT.out) {
    return endTurn(match, { left, result, used: before + (used ?? match.darts), thrown });
  }
  return endTurn(match, { left, result, thrown });
};

const startNextLeg = (match) => ({
  ...match,
  // Players take turns throwing first
  ...newLeg(match.scores.length, other(match.starter, match.scores.length)),
  lastTurn: null,
});

const whilePlaying = (handle) => (match, event) =>
  match.legWinner === null ? handle(match, event) : match;

const HANDLERS = {
  [EVENT.dart]: whilePlaying(landDart),
  [EVENT.total]: whilePlaying(addTotal),
  [EVENT.nextLeg]: (match) =>
    match.legWinner !== null && match.winner === null ? startNextLeg(match) : match,
};

export const applyEvent = (match, event) => HANDLERS[event.type](match, event);

export const replay = (config, events) => events.reduce(applyEvent, createMatch(config));

export const averageOf = ({ points, darts }) =>
  darts ? (points / darts) * DARTS_PER_TURN : null;
