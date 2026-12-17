import { getCheckout, SHOT_TYPES } from "../data";
import { isDouble, valueOf } from "./darts";
import { memoize } from "./memoize";
import { computeRoute } from "./outs";
import { DARTS_PER_TURN, MIN_SCORE } from "./rules";
import { DEFAULT_SCORING_NUMBER, findSetup } from "./setup";

/**
 * @typedef {object} Recommendation
 * @property {string[]} aims First dart. Two entries mean "aim at the wire between".
 * @property {string[]} path The darts to throw, if each lands as intended.
 * @property {string} source Label saying where the advice came from.
 * @property {string} note
 * @property {boolean} setup True when there is no out from here.
 */

const { practical, professional, alternative, safety } = SHOT_TYPES;

// The kinds of book entry offered with each number of darts in hand, best first.
// A two dart safety isn't offered with three.
const PRIORITY = {
  1: [practical, professional, safety, alternative],
  2: [safety, practical, alternative, professional],
  3: [practical, professional, alternative],
};

const DART_PATTERN = /SB|DB|[SDT]\d+/g;
const WHOLE_DART = /^(SB|DB|[SDT]\d+)$/;

/**
 * Turns a written route into darts, if it fits in the darts in hand.
 * "T16-56" and "S6/S10-D16 or D14" leave the rest to be looked up. So does a
 * route that doesn't add up.
 */
const readRoute = memoize((score, darts, route) => {
  const [first, ...rest] = route.split("-");
  const aims = first.match(DART_PATTERN);
  if (!aims) return null; // "Impossible"

  const left = score - valueOf(aims[0]);
  if (left === 0) return isDouble(aims[0]) ? { aims, path: [aims[0]] } : null;
  if (left < MIN_SCORE || darts < 2) return null;

  const writtenInFull =
    !route.includes("/") &&
    rest.length > 0 &&
    rest.length < darts &&
    rest.every((dart) => WHOLE_DART.test(dart)) &&
    rest.reduce((sum, dart) => sum + valueOf(dart), 0) === left;

  if (writtenInFull) return { aims, path: [aims[0], ...rest] };

  const next = findOut(left, darts - 1);
  return next && { aims, path: [aims[0], ...next.path] };
});

/** @returns {Recommendation[]} Every book shot that works here, best first. */
export const getBookShots = memoize((score, darts) => {
  const priority = PRIORITY[darts];
  const seen = new Set();

  return getCheckout(score)
    .filter(({ type, route }) => route && priority.includes(type))
    .sort((a, b) => priority.indexOf(a.type) - priority.indexOf(b.type))
    .flatMap(({ type, route, note }) => {
      const shot = readRoute(score, darts, route);
      if (!shot || seen.has(shot.aims.join())) return [];
      seen.add(shot.aims.join());
      return [{ ...shot, note, source: type.label, setup: false }];
    });
});

/** @returns {Recommendation | null} The book's out, else a computed one. */
export const findOut = memoize((score, darts) => {
  const [fromBook] = getBookShots(score, darts);
  if (fromBook) return fromBook;

  const path = computeRoute(score, darts);
  return (
    path && {
      aims: [path[0]],
      path,
      source: "Worked out, not in the book",
      note: "",
      setup: false,
    }
  );
});

/**
 * @param home The number the player scores on, when there's nothing to finish.
 * @returns {Recommendation[]} Never empty for a playable score.
 */
export const getShots = memoize((score, darts, home = DEFAULT_SCORING_NUMBER) => {
  const fromBook = getBookShots(score, darts);
  if (fromBook.length) return fromBook;

  const out = findOut(score, darts);
  if (out) return [out];

  const { aim, reason } = findSetup({
    score,
    darts,
    home,
    nextOut: () => findOut(score, DARTS_PER_TURN),
  });
  return [
    {
      aims: [aim],
      path: [aim],
      source: "No out from here: set up",
      note: reason,
      setup: true,
    },
  ];
});

export const getWarnings = (score) =>
  getCheckout(score).filter(({ type }) => type === SHOT_TYPES.avoid);
