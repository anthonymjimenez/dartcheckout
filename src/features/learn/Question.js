import { formatAims } from "../../domain/darts";
import { isSameAim } from "./quiz";

const IN_WORDS = { 2: "two darts", 3: "three darts" };
const LETTERS = "ABC";
const MARKS = { correct: "✓ Correct", wrong: "× Your answer" };

const markOf = (option, response) => {
  if (!response) return undefined;
  if (isSameAim(option, response.answer)) return "correct";
  return !response.correct && isSameAim(option, response.shot) ? "wrong" : undefined;
};

/**
 * @param response Null until answered. Then { shot, answer, correct }.
 */
const Question = ({ score, darts, topic, choices, response, onAnswer }) => (
  <section className="question" aria-label="Question">
    <div className="question__setup">
      <p className="question__topic">{topic}</p>
      <p className="question__score">
        {score} <span>left</span>
      </p>
    </div>
    <h2 className="question__prompt">
      You have {IN_WORDS[darts]}. What should you aim at first?
    </h2>
    <div className="question__choices">
      {choices.map((option, index) => {
        const mark = markOf(option, response);
        return (
          <button
            key={option.aims.join()}
            type="button"
            aria-label={[formatAims(option.aims), MARKS[mark]].filter(Boolean).join(", ")}
            aria-disabled={response ? true : undefined}
            data-mark={mark}
            onClick={response ? undefined : () => onAnswer(option)}
          >
            <small>{MARKS[mark] ?? LETTERS[index]}</small>
            {formatAims(option.aims)}
          </button>
        );
      })}
    </div>
  </section>
);

export default Question;
