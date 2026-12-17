import { CHECKOUTS } from "./checkouts";
import { RANGES } from "./ranges";

// The app reads checkout data only through this module.
export const getCheckout = (score) => CHECKOUTS[score] ?? [];

export const findRange = (score) =>
  RANGES.find(({ min, max }) => score >= min && score <= max);

export const formatRange = ({ min, max }) => `${min}–${max}`;

export { RANGES };
export { SHOT_TYPES } from "./shotTypes";
