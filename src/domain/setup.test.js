import { parseDart, valueOf } from "./darts";
import { canFinish } from "./outs";
import { getShots } from "./recommend";
import { SCORING_NUMBERS } from "./setup";

const setups = SCORING_NUMBERS.flatMap((home) =>
  Array.from({ length: 500 }, (_, i) => i + 2).flatMap((score) =>
    [1, 2, 3]
      .filter((darts) => !canFinish(score, darts))
      .map((darts) => ({ score, darts, home, shot: getShots(score, darts, home)[0] }))
  )
);
const label = ({ score, darts, home, shot }) => `${score}/${darts}/${home}: ${shot.aims}`;

test.each([
  [195, "SB"],
  [188, "T18"],
  [168, "T16"],
])("the guide's example: %i with one dart aims %s", (score, aim) => {
  expect(getShots(score, 1)[0].aims).toEqual([aim]);
});

test("above 195 the aim is always the player's own number", () => {
  const odd = setups.filter(({ score, home, shot }) => score > 195 && shot.aims[0] !== `T${home}`);
  expect(odd.map(label)).toEqual([]);
});

test("with darts to spare, the aim never leaves the player's own number", () => {
  const odd = setups.filter(({ darts, home, shot }) => darts > 1 && shot.aims[0] !== `T${home}`);
  expect(odd.map(label)).toEqual([]);
});

test("nothing silly: no treble below 16, and small singles only to leave a double", () => {
  const silly = setups.filter(({ score, shot }) => {
    const [aim] = shot.aims;
    const { bed, number } = parseDart(aim);
    if (aim === "SB") return false;
    if (bed === "T") return number < 16;
    if (bed !== "S") return true;
    if (score > 80) return true;
    if (score > 60) return number < 19;
    const left = score - valueOf(aim);
    return left > 40 || left % 2 === 1;
  });
  expect(silly.map(label)).toEqual([]);
});

test("the aim itself never busts, and always comes with a reason", () => {
  const bad = setups.filter(
    ({ score, shot }) => score - valueOf(shot.aims[0]) < 2 || !shot.note || /NaN|undefined|\.5/.test(shot.note)
  );
  expect(bad.map(label)).toEqual([]);
});

test("a switch on the last dart always gets a finish", () => {
  const pointless = setups.filter(({ score, darts, home, shot }) => {
    if (darts > 1 || score <= 60 || shot.aims[0] === `T${home}`) return false;
    const { number } = parseDart(shot.aims[0]);
    return !canFinish(score - (number ?? 25), 3);
  });
  expect(pointless.map(label)).toEqual([]);
});
