import { CHECKOUTS } from "./checkouts";
import { NOTE_ERRATA } from "./errata";
import { RANGES } from "./ranges";

// The app reads checkout data only through this module.
const withErrata = (score, shots = []) =>
  NOTE_ERRATA.includes(score)
    ? shots.map((shot) => ({ ...shot, note: "" }))
    : shots;

export const getCheckout = (score) => withErrata(score, CHECKOUTS[score]);

export const findRange = (score) =>
  RANGES.find(({ min, max }) => score >= min && score <= max);

export const formatRange = ({ min, max }) => `${min}–${max}`;

export { RANGES };
export { SHOT_TYPES } from "./shotTypes";
