import { isDouble, valueOf } from "./darts";

export const DARTS_PER_TURN = 3;
export const MIN_SCORE = 2;
export const MAX_SCORE = 501;

// A leave this low can be finished with a single and a double.
export const COMFORTABLE_LEAVE = 60;

export const isPlayableScore = (score) =>
  Number.isInteger(score) && score >= MIN_SCORE && score <= MAX_SCORE;

/** Double-out: what one dart does to a score. */
export const throwDart = (score, dart) => {
  const left = score - valueOf(dart);
  if (left === 0 && isDouble(dart)) return { left, finished: true, bust: false };
  return { left, finished: false, bust: left < MIN_SCORE };
};
