import { formatAims } from "../../domain/darts";
import { summarise } from "../../domain/strays";
import { explainMiss } from "./quiz";

/** Marks the first answer given. Both sides are { shot, analysis }. */
const Result = ({ correct, mine, book, onNext, onOpen }) => {
  const { count, text } = summarise(book.analysis);

  return (
    <section className="answer" aria-live="polite" data-correct={correct}>
      <h2 className="answer__title">{correct ? "✓ Correct!" : "× Not quite"}</h2>
      {!correct && (
        <p className="answer__key">
          You picked <strong>{formatAims(mine.shot.aims)}</strong>. The answer is{" "}
          <strong>{formatAims(book.shot.aims)}</strong>.
        </p>
      )}
      <p>{correct ? `${count} ${text}.` : explainMiss(mine, book)}</p>
      {book.shot.note && <p className="note">{book.shot.note}</p>}
      <div className="answer__actions">
        <button type="button" className="button button--primary" onClick={onNext}>
          Next question
        </button>
        <button type="button" className="button" onClick={onOpen}>
          Open in Checkout
        </button>
      </div>
    </section>
  );
};

export default Result;
