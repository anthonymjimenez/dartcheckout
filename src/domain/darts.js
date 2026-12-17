// Darts are written the way the book writes them: S8, D20, T16, SB, DB.
// MISS is a dart that scores nothing.

export const BOARD_ORDER = [
  20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5,
];

export const SINGLE_BULL = "SB";
export const DOUBLE_BULL = "DB";
export const MISS = "OFF";

const BEDS = {
  S: { multiplier: 1, name: "Single" },
  D: { multiplier: 2, name: "Double" },
  T: { multiplier: 3, name: "Treble" },
};

const SPECIALS = {
  [SINGLE_BULL]: { value: 25, short: "25", long: "Outer bull" },
  [DOUBLE_BULL]: { value: 50, short: "Bull", long: "Bull" },
  [MISS]: { value: 0, short: "Off board", long: "Off the board" },
};

export const SCORING_DARTS = [
  SINGLE_BULL,
  DOUBLE_BULL,
  ...BOARD_ORDER.flatMap((number) =>
    Object.keys(BEDS).map((bed) => `${bed}${number}`)
  ),
];

/** "T16" -> { bed: "T", number: 16 }. The bulls and MISS have neither. */
export const parseDart = (dart) =>
  SPECIALS[dart] ? {} : { bed: dart[0], number: Number(dart.slice(1)) };

export const valueOf = (dart) => {
  if (SPECIALS[dart]) return SPECIALS[dart].value;
  const { bed, number } = parseDart(dart);
  return BEDS[bed].multiplier * number;
};

export const isDouble = (dart) => dart[0] === "D"; // Includes DB
export const isBull = (dart) => dart === SINGLE_BULL || dart === DOUBLE_BULL;

export const shortName = (dart) => SPECIALS[dart]?.short ?? dart;

export const longName = (dart) => {
  if (SPECIALS[dart]) return SPECIALS[dart].long;
  const { bed, number } = parseDart(dart);
  return `${BEDS[bed].name} ${number}`;
};

export const formatAims = (aims) => aims.map(shortName).join(" / ");

export const neighboursOf = (number) => {
  const index = BOARD_ORDER.indexOf(number);
  return [BOARD_ORDER[(index + 19) % 20], BOARD_ORDER[(index + 1) % 20]];
};
