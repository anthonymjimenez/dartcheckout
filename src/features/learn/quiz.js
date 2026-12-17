import { SCORING_DARTS, formatAims, isDouble, valueOf } from "../../domain/darts";
import { memoize } from "../../domain/memoize";
import { PREFERRED_LEAVES } from "../../domain/outs";
import { findOut, getBookShots, getShots } from "../../domain/recommend";
import { COMFORTABLE_LEAVE, MIN_SCORE, isPlayableScore } from "../../domain/rules";

const CHOICE_COUNT = 3;
const BIG_TARGETS = ["T19", "T18", "T17", "SB", "T16", "S20"];
const LAST_RESORTS = ["T19", "T20", "D2", "S1", "D1"];

/** An aim, with the out it leads to if it lands. Path is null if there isn't one. */
export const shotFromAim = (score, darts, aim) => {
  const left = score - valueOf(aim);
  if (left === 0 && isDouble(aim)) return { aims: [aim], path: [aim] };

  const next = left >= MIN_SCORE && darts > 1 ? findOut(left, darts - 1) : null;
  return { aims: [aim], path: next && [aim, ...next.path] };
};

// Plausible first darts, most tempting first. The first few that work are offered.
function* candidates(score, darts) {
  const aimAt = (aim) => shotFromAim(score, darts, aim);
  const big = score > COMFORTABLE_LEAVE;

  if (big) yield aimAt("T20");
  yield* getBookShots(score, darts);
  if (big) yield* BIG_TARGETS.map(aimAt);

  yield* PREFERRED_LEAVES.map((leave) => score - leave)
    .filter((single) => single >= 1 && single <= 20)
    .map((single) => aimAt(`S${single}`));
  yield* SCORING_DARTS.map(aimAt);
}

// Steady per score, so the right answer isn't always in the same place.
const shuffleKey = (score, { aims }) => (valueOf(aims[0]) * 7 + score) % 11;

/** Every shot that counts as correct. The book sometimes lists two, as on 70. */
export const getAnswers = memoize((score, darts) => {
  const shots = getShots(score, darts);
  return shots.filter(({ source }) => source === shots[0].source);
});

// "S6" counts as "S6 / S10", so the two can't be separate choices.
const overlaps = (shot, other) => shot.aims.some((aim) => other.aims.includes(aim));

export const getChoices = memoize((score, darts) => {
  if (!isPlayableScore(score)) return [];

  // Exactly one choice is correct.
  const [answer, ...alsoCorrect] = getAnswers(score, darts);
  const choices = [answer];

  const offer = (shot) => {
    const taken = [...choices, ...alsoCorrect].some((other) => overlaps(shot, other));
    if (!taken && choices.length < CHOICE_COUNT) choices.push(shot);
  };

  for (const shot of candidates(score, darts)) if (shot.path) offer(shot);
  // Some scores have only one way out, so add some wrong answers.
  LAST_RESORTS.forEach((aim) => offer({ aims: [aim], path: null }));

  return choices.sort((a, b) => shuffleKey(score, a) - shuffleKey(score, b));
});

export const isSameAim = (shot, answer) =>
  shot.aims.every((aim) => answer.aims.includes(aim));

export const findAnswer = (shot, answers) => answers.find((answer) => isSameAim(shot, answer));

/** Why a wrong answer is wrong. Both sides are { shot, analysis }. */
export const explainMiss = (mine, book) => {
  const yours = formatAims(mine.shot.aims);
  const theirs = formatAims(book.shot.aims);
  const [m, b] = [mine.analysis, book.analysis];

  if (!mine.shot.path) {
    return `Even if you hit ${yours}, there’s no out left this turn.`;
  }
  if (m.total !== b.total) {
    return `The book goes ${theirs}. The two targets stray into different amounts of board, so compare what each miss leaves.`;
  }
  if (b.easy > m.easy) {
    return `${theirs} forgives more. A stray from ${yours} leaves an easy out on ${m.easy} of ${m.total} landings. From ${theirs}, it’s ${b.easy}.`;
  }
  if (b.easy === m.easy && b.alive > m.alive) {
    return `${theirs} forgives more. A stray from ${yours} keeps the out alive on ${m.alive} of ${m.total} landings. From ${theirs}, it’s ${b.alive}.`;
  }
  if (b.easy === m.easy && b.alive === m.alive) {
    return `Both survive the same number of strays, but the book prefers ${theirs}.`;
  }
  return `${yours} holds up as well or better on a simple count, but the book also weighs what each miss leaves.`;
};
