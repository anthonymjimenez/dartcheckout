import {
  DOUBLE_BULL,
  SCORING_DARTS,
  SINGLE_BULL,
  parseDart,
  valueOf,
} from "./darts";
import { memoize } from "./memoize";
import { MIN_SCORE } from "./rules";

// Most comfortable doubles to leave, best first.
export const PREFERRED_LEAVES = [
  40, 32, 36, 24, 16, 20, 8, 28, 12, 4, 38, 30, 26, 34, 22, 18, 14, 10, 6, 2, 50,
];

// How much harder each target is than a single, used to rank computed routes.
const TARGET_COST = { S: 0, T: 20, D: 30, [SINGLE_BULL]: 12, [DOUBLE_BULL]: 45 };

const finishingDart = (score) => {
  if (score === 50) return DOUBLE_BULL;
  return score >= 2 && score <= 40 && score % 2 === 0 ? `D${score / 2}` : null;
};

/** Can `score` be taken out with this many darts? */
export const canFinish = memoize(
  (score, darts) =>
    darts > 0 &&
    (Boolean(finishingDart(score)) ||
      (darts > 1 &&
        SCORING_DARTS.some((dart) => {
          const left = score - valueOf(dart);
          return left >= MIN_SCORE && canFinish(left, darts - 1);
        })))
);

/** Can it be taken out with only singles, then a double other than the bull? */
export const canFinishEasily = memoize(
  (score, darts) =>
    darts > 0 &&
    ((score !== 50 && Boolean(finishingDart(score))) ||
      (darts > 1 &&
        SCORING_DARTS.some((dart) => {
          const left = score - valueOf(dart);
          return (
            parseDart(dart).bed === "S" &&
            left >= MIN_SCORE &&
            canFinishEasily(left, darts - 1)
          );
        })))
);

/** The most comfortable route, for scores the book doesn't cover. */
export const computeRoute = memoize((score, darts) => {
  if (darts < 1) return null;

  const finish = finishingDart(score);
  if (finish) return [finish];
  if (darts < 2) return null;

  let best = null;
  let bestCost = Infinity;

  for (const dart of SCORING_DARTS) {
    const left = score - valueOf(dart);
    if (left < MIN_SCORE) continue;

    const rest = computeRoute(left, darts - 1);
    if (!rest) continue;

    const cost =
      rest.length * 100 +
      (TARGET_COST[dart] ?? TARGET_COST[dart[0]]) +
      PREFERRED_LEAVES.indexOf(valueOf(rest[rest.length - 1])) -
      valueOf(dart) / 100;

    if (cost < bestCost) {
      bestCost = cost;
      best = [dart, ...rest];
    }
  }

  return best;
});
