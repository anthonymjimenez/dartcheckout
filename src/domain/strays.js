import {
  BOARD_ORDER,
  DOUBLE_BULL,
  MISS,
  SINGLE_BULL,
  isBull,
  neighboursOf,
  parseDart,
} from "./darts";
import { memoize } from "./memoize";
import { canFinish, canFinishEasily } from "./outs";
import {
  COMFORTABLE_LEAVE,
  DARTS_PER_TURN,
  throwDart,
} from "./rules";

// Where a dart aimed at each kind of target plausibly lands.
const STRAYS = {
  S: (number, [left, right]) => [`T${number}`, `D${number}`, `S${left}`, `S${right}`],
  T: (number, [left, right]) => [`S${number}`, `S${left}`, `T${left}`, `S${right}`, `T${right}`],
  D: (number, [left, right]) => [`S${number}`, MISS, `D${left}`, `S${left}`, `D${right}`, `S${right}`],
};

const BULL_LANDINGS = [
  SINGLE_BULL,
  DOUBLE_BULL,
  ...[...BOARD_ORDER].sort((a, b) => a - b).map((number) => `S${number}`),
];

const landingsForAim = (aim) => {
  if (isBull(aim)) return [aim, ...BULL_LANDINGS]; // The target first
  const { bed, number } = parseDart(aim);
  return [aim, ...STRAYS[bed](number, neighboursOf(number))];
};

export const landingsFor = memoize((...aims) => [
  ...new Set(aims.flatMap(landingsForAim)),
]);

export const OUTCOMES = {
  out: { mark: "★", label: "Game shot", alive: true, easy: true },
  good: { mark: "✓", label: "No treble or bull", nextTurnLabel: "60 or less", alive: true, easy: true },
  open: { mark: "·", label: "Still scoring", alive: true, easy: false },
  hard: { mark: "!", label: "Needs treble or bull", nextTurnLabel: "61 or more", alive: true, easy: false },
  gone: { mark: "–", label: "No out this turn", nextTurnLabel: "No finish", alive: false, easy: false },
  bust: { mark: "×", label: "Bust", alive: false, easy: false },
};

/**
 * What a landing does for the player. When the out can't come this turn (last
 * dart, or setting up), it's judged by what it leaves for the next turn.
 */
export const judgeLanding = ({ score, darts, dart, setup = false }) => {
  const { left, finished, bust } = throwDart(score, dart);
  const result = (outcome) => ({ dart, left, outcome });

  if (finished) return result("out");
  if (bust) return result("bust");

  const nextTurn = setup || darts === 1;
  const dartsToFollow = nextTurn ? DARTS_PER_TURN : darts - 1;

  const easy = nextTurn
    ? left <= COMFORTABLE_LEAVE
    : canFinishEasily(left, dartsToFollow);

  if (easy) return result("good");
  return result(canFinish(left, dartsToFollow) ? "hard" : "gone");
};

export const analyseAim = ({ score, darts, aims, setup = false }) => {
  const landings = landingsFor(...aims).map((dart) =>
    judgeLanding({ score, darts, dart, setup })
  );

  return {
    score,
    darts,
    aims,
    landings,
    nextTurn: setup || darts === 1,
    // A bull shot can land in every number, so it's summarised differently.
    wide: aims.some(isBull),
    total: landings.length,
    easy: landings.filter(({ outcome }) => OUTCOMES[outcome].easy).length,
    alive: landings.filter(({ outcome }) => OUTCOMES[outcome].alive).length,
  };
};

/** The headline numbers for an analysed aim. */
export const summarise = ({ total, easy, alive, nextTurn, wide }) => {
  if (easy && !wide) {
    return {
      count: `${easy} of ${total}`,
      unit: nextTurn ? "good leaves" : "easy outs",
      text: nextTurn
        ? "landings finish it or leave 60 or less"
        : "landings still finish without a treble or bull",
      detail: `${alive} of ${total} ${
        nextTurn ? "leave a finish for next turn" : "keep the out alive this turn"
      }`,
    };
  }

  return {
    count: `${alive} of ${total}`,
    unit: nextTurn ? "leave a finish" : "outs alive",
    text: nextTurn
      ? "landings leave a finish for next turn"
      : "landings keep the out alive this turn",
    detail: nextTurn
      ? `${easy || "None"} leave 60 or less`
      : easy
      ? `${easy} of them need no further treble or bull`
      : "None finish without a treble or bull",
  };
};
