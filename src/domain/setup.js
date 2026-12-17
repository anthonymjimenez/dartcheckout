import {
  SCORING_DARTS,
  SINGLE_BULL,
  parseDart,
  valueOf,
} from "./darts";
import { memoize } from "./memoize";
import { analyseAim } from "./strays";

// Above this no single dart reaches a finish, so just score.
const SCORING_ONLY = 230;

const OUTCOME_WORTH = { out: 1.2, good: 1.1, hard: 1, gone: 0, bust: 0 };

// The intended bed and its single are the likeliest places to land.
const likelihood = (aim, landing) => {
  if (landing === aim) return 3;
  const { bed, number } = parseDart(aim);
  if (bed === "T" && landing === `S${number}`) return 3;
  return aim === SINGLE_BULL && parseDart(landing).bed === "S" ? 0.15 : 1;
};

const rate = (score, darts, aim) => {
  if (score > SCORING_ONLY) return valueOf(aim);

  let earned = 0;
  let possible = 0;

  const { landings } = analyseAim({ score, darts, aims: [aim], setup: true });
  for (const { dart, outcome } of landings) {
    const weight = likelihood(aim, dart);
    possible += weight;
    earned += weight * OUTCOME_WORTH[outcome];
  }

  return earned / possible + valueOf(aim) / 100000;
};

/** With no out available, the target most likely to leave one next turn. */
export const findSetupAim = memoize((score, darts) => {
  let best = { rating: -Infinity, aim: null };

  for (const aim of SCORING_DARTS) {
    if (aim[0] === "D") continue;
    const rating = rate(score, darts, aim);
    if (rating > best.rating) best = { rating, aim };
  }

  return best.aim;
});
