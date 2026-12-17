import { MISS, SCORING_DARTS, valueOf } from "./darts";
import { EVENTS, createTurn, turnReducer } from "./turn";

const land = (turn, ...darts) =>
  darts.reduce((state, dart) => turnReducer(state, { type: "land", dart }), turn);

test("68, single 8: 60 left and two darts", () => {
  expect(land(createTurn(68), "S8")).toMatchObject({ score: 60, darts: 2, turnStart: 68 });
});

test("a double that reaches zero is game shot", () => {
  const turn = land(createTurn(68), "S8", "S20", "D20");
  expect(turn).toMatchObject({ score: 0, event: { type: EVENTS.finished } });
  expect(land(turn, "S1")).toBe(turn);
});

test.each([
  ["going below zero", 10, "S20"],
  ["leaving one", 9, "S8"],
  ["zero without a double", 20, "S20"],
])("%s is a bust", (name, score, dart) => {
  expect(land(createTurn(score), dart)).toMatchObject({
    score,
    darts: 3,
    event: { type: EVENTS.bust },
  });
});

test("a bust goes back to where the turn started", () => {
  expect(land(createTurn(68), "S8", "T20")).toMatchObject({ score: 68, darts: 3 });
});

test("a bust asks for the score when the start of the turn is unknown", () => {
  expect(land(createTurn(60, 2), "T20")).toMatchObject({ score: null, darts: 3 });
});

test("the third dart starts a new turn", () => {
  expect(land(createTurn(100), "S20", "S1", MISS)).toMatchObject({
    score: 79,
    darts: 3,
    turnStart: 79,
    thrown: [],
  });
});

test("darts keep their number when we join partway through a turn", () => {
  expect(land(createTurn(121, 2), "T20").thrown).toMatchObject([{ number: 2 }]);
  expect(land(createTurn(68), "S8", "S20").thrown).toMatchObject([{ number: 1 }, { number: 2 }]);
});

test("undo steps back one dart at a time", () => {
  const start = createTurn(68);
  const one = land(start, "S8");
  const two = land(one, "S20");
  expect(turnReducer(two, { type: "undo" })).toBe(one);
  expect(turnReducer(one, { type: "undo" })).toBe(start);
});

test("every dart, from every score and dart count, follows double-out", () => {
  const wrong = [];
  for (let score = 2; score <= 501; score++) {
    for (let darts = 1; darts <= 3; darts++) {
      for (const dart of [...SCORING_DARTS, MISS]) {
        const next = land(createTurn(score, darts), dart);
        const left = score - valueOf(dart);
        const out = left === 0 && dart[0] === "D";
        const bust = !out && left < 2;
        const restore = darts === 3 ? score : null;
        const expected = out
          ? [0, darts - 1]
          : bust
          ? [restore, 3]
          : [left, darts === 1 ? 3 : darts - 1];
        if (next.score !== expected[0] || next.darts !== expected[1]) wrong.push([score, darts, dart]);
      }
    }
  }
  expect(wrong).toEqual([]);
});
