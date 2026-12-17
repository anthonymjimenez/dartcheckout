import { BOARD_ORDER, DOUBLE_BULL, MISS, SINGLE_BULL } from "../../domain/darts";
import { angleOf, dartAt, pointAt } from "./geometry";
import { START_CURSOR, dartUnder, moveCursor } from "./keyboard";

const on = (radius, number) => pointAt(radius, angleOf(number));

test.each(BOARD_ORDER)("every bed of the %i scores as itself", (number) => {
  for (const offset of [-8.5, 0, 8.5]) {
    const at = (radius) => dartAt(pointAt(radius, angleOf(number) + offset));
    expect([50, 103.5, 134, 165.5].map(at)).toEqual([`S${number}`, `T${number}`, `S${number}`, `D${number}`]);
  }
});

test("bulls and misses", () => {
  expect(dartAt({ x: 0, y: 0 })).toBe(DOUBLE_BULL);
  expect(dartAt(on(11, 20))).toBe(SINGLE_BULL);
  expect(dartAt(on(188, 20))).toBe(MISS);
});

test("a finger near a ring counts as the ring, a mouse doesn't", () => {
  expect(dartAt(on(111, 16))).toBe("S16");
  expect(dartAt(on(111, 16), { touch: true })).toBe("T16");
  expect(dartAt(on(134, 8), { touch: true })).toBe("S8");
});

test("the arrow keys reach every target", () => {
  const seen = new Set();
  const queue = [START_CURSOR];
  while (queue.length) {
    const cursor = queue.pop();
    const key = JSON.stringify(cursor);
    if (seen.has(key)) continue;
    seen.add(key);
    ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].forEach((arrow) => queue.push(moveCursor(cursor, arrow)));
  }
  expect(new Set([...seen].map((key) => dartUnder(JSON.parse(key)))).size).toBe(63);
});
