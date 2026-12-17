// What to aim at when there's no finish from here.
//
// The idea is to do the ordinary thing until it matters: score on 20 or 19, and
// only move when this dart decides whether the next turn has a finish. The
// targets stay ones a player would recognise, even where the maths would shave
// a fraction of a dart with something like T7 on 501.
import {
  SINGLE_BULL,
  longName,
  neighboursOf,
  parseDart,
  valueOf,
} from "./darts";
import { canFinish } from "./outs";
import { COMFORTABLE_LEAVE, DARTS_PER_TURN, MIN_SCORE, throwDart } from "./rules";

/** The numbers a player can choose to score on. */
export const SCORING_NUMBERS = [20, 19];
export const DEFAULT_SCORING_NUMBER = 20;

// Above this, no single dart can leave a finish.
export const SETUP_FROM = 230;

const HIGHEST_FINISH = 170;
// From here down every score has a finish.
const ALL_CLEAR = 158;
// The only places to move to, in the order to try them.
const SWITCH_TO = [20, 19, 18];
const TRAP_FREE = [20, 19, 18, 17, 16];

const leavesFinish = (left) => left >= MIN_SCORE && canFinish(left, DARTS_PER_TURN);

const strayDarts = (number) => [
  `T${number}`,
  `S${number}`,
  ...neighboursOf(number).flatMap((next) => [`S${next}`, `T${next}`]),
];

const isTrapFree = (score, number) =>
  strayDarts(number).every((dart) => leavesFinish(score - valueOf(dart)));

const name = (dart) => longName(dart).toLowerCase();

/**
 * Checked from the top. The first rule to return a shot wins.
 * @type {{id: string, pick: (position: object) => {aim: string, reason: string} | null}[]}
 */
export const SETUP_RULES = [
  {
    id: "just score",
    pick: ({ score, home }) => {
      if (score <= SETUP_FROM) return null;
      const [left, right] = neighboursOf(home);
      return {
        aim: `T${home}`,
        reason: `Just score. If it drifts off ${home}, you get ${left} or ${right}.`,
      };
    },
  },
  {
    id: "darts to spare",
    pick: ({ score, darts, home }) =>
      darts > 1 && {
        aim: `T${home}`,
        reason:
          score > HIGHEST_FINISH
            ? "Keep scoring. Your last dart is the one that sets up the finish."
            : `No finish on ${score} with ${darts} darts. Score now, and set up with the last one.`,
      },
  },
  {
    id: "leave a double",
    pick: ({ score, nextOut }) => {
      if (score > COMFORTABLE_LEAVE) return null;
      const [aim] = nextOut().aims;
      return {
        aim,
        reason: `A ${name(aim)} leaves double ${(score - valueOf(aim)) / 2} for next turn.`,
      };
    },
  },
  {
    id: "single to 60 or less",
    pick: ({ score, home }) => {
      const number = [home, 20].find((each) => score - each <= COMFORTABLE_LEAVE);
      return (
        number && {
          aim: `S${number}`,
          reason: `A single ${number} is enough. It leaves ${score - number}, with no treble needed next turn.`,
        }
      );
    },
  },
  {
    id: "bull to 60 or less",
    pick: ({ score }) =>
      score - 25 <= COMFORTABLE_LEAVE && {
        aim: SINGLE_BULL,
        reason: `The outer bull leaves ${score - 25}, with no treble needed next turn.`,
      },
  },
  {
    id: "all clear",
    pick: ({ score, home }) =>
      score <= ALL_CLEAR && {
        aim: `T${home}`,
        reason: `Keep scoring. Anything you leave from ${score} has a finish next turn.`,
      },
  },
  {
    id: "avoid the traps",
    pick: ({ score, home }) => {
      if (score > HIGHEST_FINISH) return null;
      if (isTrapFree(score, home)) {
        return { aim: `T${home}`, reason: `Every stray from ${home} still leaves a finish.` };
      }
      const number = TRAP_FREE.find((each) => isTrapFree(score, each));
      if (!number) {
        return {
          aim: `T${home}`,
          reason: `Stay on ${home}. A single leaves ${score - home}, which has a finish.`,
        };
      }
      const trap = strayDarts(home).find((dart) => !leavesFinish(score - valueOf(dart)));
      return {
        aim: `T${number}`,
        reason: `A ${name(trap)} would leave ${score - valueOf(trap)}, which has no finish. Every stray from ${number} leaves one.`,
      };
    },
  },
  {
    id: "single onto a finish",
    pick: ({ score, home }) => {
      if (leavesFinish(score - home)) {
        return {
          aim: `T${home}`,
          reason: `Stay on ${home}. Even a single leaves ${score - home}, a finish.`,
        };
      }
      const number = SWITCH_TO.find((each) => leavesFinish(score - each));
      if (number) {
        return {
          aim: `T${number}`,
          reason: `A single ${home} would leave ${score - home}, which has no finish. A single ${number} leaves ${score - number}.`,
        };
      }
      return (
        leavesFinish(score - 25) && {
          aim: SINGLE_BULL,
          reason: `No single number gets you to a finish. The outer bull leaves ${score - 25}.`,
        }
      );
    },
  },
  {
    id: "treble onto a finish",
    pick: ({ score, home }) => ({
      aim: `T${home}`,
      reason: leavesFinish(score - 3 * home)
        ? `Just score. Treble ${home} would leave ${score - 3 * home}, a finish.`
        : "Just score. One dart can’t safely set up a finish from here.",
    }),
  },
];

/** @param position {score, darts, home, nextOut}, where nextOut gets next turn's out. */
export const findSetup = (position) => {
  for (const { pick } of SETUP_RULES) {
    const shot = pick(position);
    if (!shot) continue;

    const { bed, number } = parseDart(shot.aim);
    const trebleBusts = bed === "S" && throwDart(position.score, `T${number}`).bust;
    return trebleBusts
      ? { ...shot, reason: `${shot.reason} Stay out of the treble, it busts.` }
      : shot;
  }
  return null;
};
