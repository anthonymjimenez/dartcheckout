import { CHECKOUTS } from "../data/checkouts";
import { SHOT_TYPES } from "../data/shotTypes";
import { valueOf } from "./darts";
import { canFinish } from "./outs";
import { getShots } from "./recommend";
import { analyseAim } from "./strays";

const SCORES = Array.from({ length: 169 }, (_, i) => i + 2);

test("every recommended out adds up, fits the darts in hand and ends on a double", () => {
  const wrong = [];
  for (const score of SCORES) {
    for (const darts of [1, 2, 3]) {
      for (const { path, setup } of getShots(score, darts)) {
        const valid = canFinish(score, darts)
          ? !setup &&
            path.length <= darts &&
            path.reduce((sum, dart) => sum + valueOf(dart), 0) === score &&
            path[path.length - 1][0] === "D"
          : setup;
        if (!valid) wrong.push([score, darts, path]);
      }
    }
  }
  expect(wrong).toEqual([]);
});

test("every route in the book can still be reached", () => {
  const missing = SCORES.flatMap((score) =>
    CHECKOUTS[score]
      .filter(({ type, route }) => route && route !== "Impossible" && type !== SHOT_TYPES.avoid)
      .filter(({ route }) => {
        const first = route.split("-")[0].match(/SB|DB|[SDT]\d+/g).join();
        return ![1, 2, 3].some((darts) =>
          getShots(score, darts).some(({ aims }) => aims.join() === first)
        );
      })
      .map(({ route }) => `${score}: ${route}`)
  );
  expect(missing).toEqual([]);
});

test("68: T16 is more forgiving than T20", () => {
  expect(getShots(68, 3)[0].aims).toEqual(["T16"]);
  expect(analyseAim({ score: 68, darts: 3, aims: ["T16"] })).toMatchObject({ easy: 5, total: 6 });
  expect(analyseAim({ score: 68, darts: 3, aims: ["T20"] })).toMatchObject({ easy: 3, total: 6 });
});

test("with two darts the advice changes", () => {
  expect(getShots(68, 2)[0].aims).toEqual(["T18"]);
});

test("45 goes S13 D16", () => {
  expect(getShots(45, 3)[0].path).toEqual(["S13", "D16"]);
});

test("a two dart safety is never offered with three darts", () => {
  const offered = SCORES.filter((score) =>
    getShots(score, 3).some(({ source }) => source === SHOT_TYPES.safety.label)
  );
  expect(offered).toEqual([]);
});
