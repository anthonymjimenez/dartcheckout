import { canFinish } from "../../domain/outs";
import { findAnswer, getAnswers, getChoices, shotFromAim } from "./quiz";

test("every question has three distinct choices and exactly one correct", () => {
  const wrong = [];
  for (let score = 2; score <= 170; score++) {
    for (const darts of [2, 3]) {
      if (!canFinish(score, darts)) continue;
      const choices = getChoices(score, darts);
      const aims = choices.flatMap((choice) => choice.aims);
      const correct = choices.filter((choice) => findAnswer(choice, getAnswers(score, darts)));
      if (choices.length !== 3 || correct.length !== 1 || new Set(aims).size !== aims.length) {
        wrong.push([score, darts]);
      }
    }
  }
  expect(wrong).toEqual([]);
});

test.each(["T18", "T10"])("%s is a correct answer on 70", (aim) => {
  expect(findAnswer(shotFromAim(70, 3, aim), getAnswers(70, 3))).toBeTruthy();
});

test("either side of the wire is a correct answer", () => {
  for (const aim of ["S6", "S10"]) {
    expect(findAnswer(shotFromAim(46, 2, aim), getAnswers(46, 2))).toBeTruthy();
  }
});
