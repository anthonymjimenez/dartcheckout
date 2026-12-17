import { CHECKOUTS } from "./checkouts";
import { RANGES } from "./ranges";

// Wrong in the source data. Remove an entry here when its data is corrected.
const KNOWN_BAD_ROUTES = ["45: S13-D18"];

const MULTIPLIER = { S: 1, D: 2, T: 3 };

const dartValue = (dart) => {
  if (dart === "SB") return 25;
  if (dart === "DB") return 50;
  if (/^\d+$/.test(dart)) return Number(dart); // Score left for later darts
  return MULTIPLIER[dart[0]] * Number(dart.slice(1));
};

test("every score from 2 to 170 has at least one route", () => {
  for (let score = 2; score <= 170; score++) {
    expect(CHECKOUTS[score].some(({ route }) => route)).toBe(true);
  }
});

test("ranges cover 2 to 170 without gaps or overlaps", () => {
  expect(RANGES[0].min).toBe(2);
  expect(RANGES[RANGES.length - 1].max).toBe(170);
  RANGES.slice(1).forEach(({ min }, i) => expect(min).toBe(RANGES[i].max + 1));
});

// Split routes such as "S6/S10-D16 or D14" are prose, so they aren't checked.
test("every unambiguous route adds up to its score", () => {
  const wrong = Object.entries(CHECKOUTS).flatMap(([score, shots]) =>
    shots
      .filter(({ route }) => route && !/\/|Impossible/.test(route))
      .filter(
        ({ route }) =>
          route.split("-").reduce((sum, dart) => sum + dartValue(dart), 0) !==
          Number(score)
      )
      .map(({ route }) => `${score}: ${route}`)
  );

  expect(wrong).toEqual(KNOWN_BAD_ROUTES);
});
