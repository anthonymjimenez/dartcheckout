import {
  BOARD_ORDER,
  DOUBLE_BULL,
  MISS,
  SINGLE_BULL,
  parseDart,
} from "../../domain/darts";

// Up and down move through the rings, left and right around the numbers.
const LADDER = [DOUBLE_BULL, SINGLE_BULL, "S", "T", "D", MISS];
const MOVES = {
  ArrowUp: { out: 1, around: 0 },
  ArrowDown: { out: -1, around: 0 },
  ArrowRight: { out: 0, around: 1 },
  ArrowLeft: { out: 0, around: -1 },
};

export const START_CURSOR = { rung: 3, position: 0 };

export const cursorFor = (dart) => {
  if (!dart) return START_CURSOR;
  const { bed, number } = parseDart(dart);
  return {
    rung: LADDER.indexOf(bed ?? dart),
    position: number ? BOARD_ORDER.indexOf(number) : 0,
  };
};

export const moveCursor = ({ rung, position }, key) => {
  const move = MOVES[key];
  if (!move) return null;
  return {
    rung: Math.max(0, Math.min(LADDER.length - 1, rung + move.out)),
    position: (position + move.around + BOARD_ORDER.length) % BOARD_ORDER.length,
  };
};

export const dartUnder = ({ rung, position }) => {
  const step = LADDER[rung];
  return "SDT".includes(step) ? `${step}${BOARD_ORDER[position]}` : step;
};
