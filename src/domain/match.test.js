import { SCORING_DARTS, valueOf } from "./darts";
import { EVENT, RESULT, averageOf, readTotal, replay } from "./match";
import { planDart } from "./plan";

const SOLO = { players: [{ name: "You", home: 19 }], firstTo: 1 };
const PAIR = { players: [{ name: "A", home: 19 }, { name: "B", home: 20 }], firstTo: 2 };

const darts = (...list) => list.map((dart) => ({ type: EVENT.dart, dart }));
const total = (points, used) => ({ type: EVENT.total, points, used });
const NINE_DARTER = darts("T20", "T20", "T20", "T20", "T20", "T20", "T20", "T19", "D12");
const TO_40 = [total(180), total(180), total(101)];

test("three darts end the turn", () => {
  const match = replay(PAIR, darts("T20", "S20", "S5"));
  expect(match).toMatchObject({ scores: [416, 501], current: 1, darts: 3, turnStart: 501 });
  expect(match.lastTurn).toMatchObject({ player: 0, points: 85 });
});

test("a nine darter", () => {
  const match = replay(SOLO, NINE_DARTER);
  expect(match).toMatchObject({ winner: 0, legWinner: 0, scores: [0] });
  expect(match.leg[0]).toEqual({ darts: 9, toFinish: 6 });
  expect(averageOf(match.totals[0])).toBe(167);
});

test.each([["T20"], ["S20", "S20"], ["S20", "S19"]])("%s from 40 can be a bust", (...list) => {
  const match = replay(SOLO, [...TO_40, ...darts(...list)]);
  expect(match).toMatchObject({ scores: [40], darts: 3 });
  expect(match.lastTurn).toMatchObject({ result: RESULT.bust, points: 0 });
  expect(match.totals[0].darts).toBe(12);
});

test("a game shot counts only the darts it took", () => {
  expect(replay(SOLO, [...TO_40, ...darts("D20")]).leg[0].darts).toBe(10);
  expect(replay(SOLO, [...TO_40, total(40, 2)]).leg[0].darts).toBe(11);
});

test("typed totals must be possible", () => {
  const start = replay(SOLO, []);
  for (const points of [181, 179, 178, 176, 175, 173, 172, 169, 163, -1, 2.5]) {
    expect(readTotal(start, points)).toBeNull();
  }
  expect(readTotal(start, 180)).toEqual({ result: RESULT.scored, left: 321 });
  const on40 = replay(SOLO, TO_40);
  expect(readTotal(on40, 40)).toEqual({ result: RESULT.out, left: 0, outIn: [1, 2, 3] });
  expect(readTotal(on40, 39).result).toBe(RESULT.bust);
});

test("a typed total can finish a turn that was started dart by dart", () => {
  const match = replay(SOLO, [...darts("T19"), total(26)]);
  expect(match).toMatchObject({ scores: [418], darts: 3 });
  expect(match.totals[0]).toEqual({ points: 83, darts: 3 });
});

test("players take turns starting legs, and the match ends at first-to", () => {
  const next = { type: EVENT.nextLeg };
  const legToA = [total(180), total(0), total(180), total(0), total(141, 3)];
  const second = replay(PAIR, [...legToA, next]);
  expect(second).toMatchObject({ legsWon: [1, 0], starter: 1, current: 1, scores: [501, 501] });

  const done = replay(PAIR, [...legToA, next, total(0), ...legToA]);
  expect(done).toMatchObject({ legsWon: [2, 0], winner: 0 });
  expect(replay(PAIR, [...legToA, next, total(0), ...legToA, next, total(60)])).toEqual(done);
});

test("random legs never reach an impossible score, and always get a plan", () => {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const wrong = [];
  for (let game = 0; game < 300; game++) {
    const events = [];
    let match = replay(SOLO, events);
    while (match.legWinner === null && events.length < 120) {
      const score = match.scores[0];
      const { shot } = planDart(score, match.darts, 19);
      const dart = random() < 0.5 ? shot.aims[0] : SCORING_DARTS[Math.floor(random() * SCORING_DARTS.length)];
      events.push(...darts(dart));
      match = replay(SOLO, events);
      const left = match.scores[0];
      if (left === 1 || left < 0 || left > 501 || score - left > valueOf(dart)) wrong.push([score, dart, left]);
    }
  }
  expect(wrong).toEqual([]);
});
