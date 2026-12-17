import { findRange } from "../../data";
import { canFinish } from "../../domain/outs";
import { DARTS_PER_TURN } from "../../domain/rules";

export const DEFAULT_SCORE = 68;

export const scoresIn = ({ min, max }, darts = DARTS_PER_TURN) =>
  Array.from({ length: Math.max(0, max - min + 1) }, (_, i) => min + i).filter(
    (score) => canFinish(score, darts)
  );

/** The question a URL points at, falling back if there's nothing to teach. */
export const readLesson = (scoreParam, dartsParam) => {
  const score = Number(scoreParam ?? DEFAULT_SCORE);
  const darts = Number(dartsParam) === 2 ? 2 : DARTS_PER_TURN;

  if (findRange(score) && canFinish(score, darts)) return { score, darts };
  return { score: DEFAULT_SCORE, darts: DARTS_PER_TURN };
};
