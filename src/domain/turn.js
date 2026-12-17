import { DARTS_PER_TURN, isPlayableScore, throwDart } from "./rules";

/**
 * @typedef {object} Turn
 * @property {number | null} score What's left. Null while being typed.
 * @property {number} darts Darts still in hand.
 * @property {number | null} turnStart The score to return to on a bust. Null when
 *   we joined partway through a turn and can't know.
 * @property {{dart: string, point: {x: number, y: number}, number: number}[]} thrown
 *   This turn's darts. number is 1–3, and counts darts thrown before we joined.
 * @property {{type: string, dart: string} | null} event What the last dart caused.
 * @property {Turn | null} previous For undo.
 */

export const createTurn = (score, darts = DARTS_PER_TURN) => ({
  score,
  darts,
  turnStart: darts === DARTS_PER_TURN ? score : null,
  thrown: [],
  event: null,
  previous: null,
});

export const EVENTS = {
  landed: "landed",
  turnOver: "turnOver",
  bust: "bust",
  finished: "finished",
};

export const isFinished = ({ event }) => event?.type === EVENTS.finished;

const land = (turn, { dart, point }) => {
  if (!isPlayableScore(turn.score) || isFinished(turn)) return turn;

  const { left, finished, bust } = throwDart(turn.score, dart);
  const next = (type, changes) => ({
    ...turn,
    ...changes,
    event: { type, dart },
    previous: turn,
  });
  const number = DARTS_PER_TURN - turn.darts + 1;
  const thrown = [...turn.thrown, { dart, point, number }];
  const newTurn = (score) => ({
    score,
    darts: DARTS_PER_TURN,
    turnStart: score,
    thrown: [],
  });

  if (finished) return next(EVENTS.finished, { score: 0, darts: turn.darts - 1, thrown });

  if (bust) {
    return turn.turnStart === null
      ? next(EVENTS.bust, { ...newTurn(null) })
      : next(EVENTS.bust, newTurn(turn.turnStart));
  }

  if (turn.darts === 1) return next(EVENTS.turnOver, newTurn(left));

  return next(EVENTS.landed, { score: left, darts: turn.darts - 1, thrown });
};

const ACTIONS = {
  land,
  enterScore: (turn, { score, darts = turn.darts }) => createTurn(score, darts),
  setDarts: (turn, { darts }) =>
    darts === turn.darts
      ? turn
      : { ...createTurn(turn.score, darts), previous: turn },
  undo: (turn) => turn.previous ?? turn,
  restart: () => createTurn(null),
};

/** @returns {Turn} */
export const turnReducer = (turn, action) => ACTIONS[action.type](turn, action);
