// The approach to a whole leg: score, then set up, then finish.
import { memoize } from "./memoize";
import { canFinish } from "./outs";
import { getShots } from "./recommend";
import { DARTS_PER_TURN } from "./rules";
import { SETUP_FROM } from "./setup";
import { analyseAim } from "./strays";

export const PHASES = {
  score: { label: "Score" },
  setUp: { label: "Set up" },
  finish: { label: "Finish" },
};

export const getPhase = (score, darts) => {
  if (canFinish(score, darts)) return "finish";
  return score > SETUP_FROM ? "score" : "setUp";
};

// With scoring still to do, a landing is either on a finish already, or it isn't yet.
const whileScoring = (landing) => {
  if (landing.outcome === "bust") return landing;
  const ready = canFinish(landing.left, DARTS_PER_TURN);
  return { ...landing, outcome: ready ? "good" : "open" };
};

/**
 * Everything to know before a dart.
 * `scoring` is false once this dart has to make the finish or the setup.
 */
export const planDart = memoize((score, darts, home, pickedAim = "") => {
  const shots = getShots(score, darts, home);
  const shot = shots.find(({ aims }) => aims.join() === pickedAim) ?? shots[0];
  const phase = getPhase(score, darts);
  const scoring = phase === "score" || (phase === "setUp" && darts > 1);
  const analysis = analyseAim({ score, darts, aims: shot.aims, setup: shot.setup });

  return {
    phase,
    scoring,
    shots,
    shot,
    analysis: scoring
      ? { ...analysis, landings: analysis.landings.map(whileScoring) }
      : analysis,
  };
});
