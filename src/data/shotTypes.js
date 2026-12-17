// Every kind of recommendation in the book.
export const SHOT_TYPES = {
  practical: { label: "Practical" },
  professional: { label: "Professional" },
  alternative: { label: "Alternative" },
  safety: { label: "Two Dart Safety" },
  avoid: { label: "Avoid" },
};

/**
 * @typedef {object} Shot
 * @property {{label: string}} type
 * @property {string | null} route Darts joined by "-". A trailing number is the
 *   score left for the remaining darts. Null means there is no route to show.
 * @property {string} note
 */

/** @returns {(route: string, note?: string) => Shot} */
const shotOfType = (type) => (route, note = "") => ({ type, route, note });

export const practical = shotOfType(SHOT_TYPES.practical);
export const professional = shotOfType(SHOT_TYPES.professional);
export const alternative = shotOfType(SHOT_TYPES.alternative);
export const safety = shotOfType(SHOT_TYPES.safety);
export const avoid = shotOfType(SHOT_TYPES.avoid);

/** @returns {Shot} */
export const noTwoDartFinish = () => ({
  type: SHOT_TYPES.safety,
  route: null,
  note: "Impossible",
});
