import {
  BOARD_ORDER,
  DOUBLE_BULL,
  MISS,
  SINGLE_BULL,
  parseDart,
} from "../../domain/darts";

// Board units, measured from the centre of the bull.
export const VIEW_RADIUS = 203;
export const SURROUND_RADIUS = 202;
export const NUMBER_RADIUS = 188;
export const LABEL_RADIUS = 134;
export const BULL_RADIUS = { [DOUBLE_BULL]: 6.6, [SINGLE_BULL]: 15.9 };

// From the centre out. A single has two areas.
const RINGS = [
  { bed: "S", inner: 15.9, outer: 98 },
  { bed: "T", inner: 98, outer: 109 },
  { bed: "S", inner: 109, outer: 160 },
  { bed: "D", inner: 160, outer: 171 },
];
const BOARD_EDGE = 171;
const DEGREES_PER_NUMBER = 360 / BOARD_ORDER.length;

// Fingers are wider than wires, so on touch the small targets get a margin.
const TOUCH = { ring: 4, doubleBull: 10, singleBull: 21 };

export const pointAt = (radius, degrees) => {
  const radians = (degrees * Math.PI) / 180;
  return { x: radius * Math.sin(radians), y: -radius * Math.cos(radians) };
};

export const angleOf = (number) =>
  BOARD_ORDER.indexOf(number) * DEGREES_PER_NUMBER;

const at = (radius, degrees) => {
  const { x, y } = pointAt(radius, degrees);
  return `${x.toFixed(2)},${y.toFixed(2)}`;
};

const wedge = (inner, outer, from, to) =>
  `M${at(outer, from)}A${outer},${outer} 0 0 1 ${at(outer, to)}` +
  `L${at(inner, to)}A${inner},${inner} 0 0 0 ${at(inner, from)}Z`;

/** Every wedge-shaped area on the board. */
export const SEGMENTS = BOARD_ORDER.flatMap((number, index) => {
  const middle = angleOf(number);
  const half = DEGREES_PER_NUMBER / 2;

  return RINGS.map(({ bed, inner, outer }) => ({
    id: `${bed}${number}-${inner}`,
    dart: `${bed}${number}`,
    tone: index % 2 === 0 ? "even" : "odd",
    ring: bed === "S" ? "bed" : "ring",
    path: wedge(inner, outer, middle - half, middle + half),
  }));
});

const ringFor = (radius, touch) => {
  const margin = touch ? TOUCH.ring : 0;
  const narrow = RINGS.find(
    ({ bed, inner, outer }) =>
      bed !== "S" && radius >= inner - margin && radius < outer + margin
  );
  return narrow ?? RINGS[0]; // Anywhere else on the board is a single
};

/** The dart that scores at a point on the board. */
export const dartAt = ({ x, y }, { touch = false } = {}) => {
  const radius = Math.hypot(x, y);
  if (radius < (touch ? TOUCH.doubleBull : BULL_RADIUS[DOUBLE_BULL])) return DOUBLE_BULL;
  if (radius < (touch ? TOUCH.singleBull : BULL_RADIUS[SINGLE_BULL])) return SINGLE_BULL;
  if (radius >= BOARD_EDGE + (touch ? TOUCH.ring : 0)) return MISS;

  const degrees = ((Math.atan2(x, -y) * 180) / Math.PI + 360) % 360;
  const index = Math.round(degrees / DEGREES_PER_NUMBER) % BOARD_ORDER.length;
  return `${ringFor(radius, touch).bed}${BOARD_ORDER[index]}`;
};

const TARGET = {
  S: { distance: 134, size: 23 },
  T: { distance: 103.5, size: 14 },
  D: { distance: 165.5, size: 10 },
  [SINGLE_BULL]: { distance: 0, size: 20 },
  [DOUBLE_BULL]: { distance: 0, size: 12 },
};

/** Where to draw the ring for an aim. */
export const targetOf = (dart) => {
  const { bed, number } = parseDart(dart);
  const { distance, size } = TARGET[bed ?? dart];
  const centre = number ? pointAt(distance, angleOf(number)) : { x: 0, y: 0 };
  return { ...centre, size };
};

/** A representative point, for darts entered without clicking the board. */
export const centreOf = (dart) => {
  if (dart === MISS) return pointAt(178, 9);
  if (dart === SINGLE_BULL) return pointAt(11, 45);
  const { x, y } = targetOf(dart);
  return { x, y };
};
