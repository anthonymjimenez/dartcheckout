import { useState } from "react";
import { DARTS_PER_TURN } from "../../domain/rules";
import { RESULT, readTotal } from "../../domain/match";

const WORDS = { 1: "last dart", 2: "last two darts", 3: "turn" };

// For when tapping every dart is too slow, like the other player's turn.
const TotalEntry = ({ match, onSubmit, onCancel }) => {
  const [entry, setEntry] = useState("");
  const read = entry === "" ? null : readTotal(match, Number(entry));
  const what = match.darts === DARTS_PER_TURN ? "this turn" : `the ${WORDS[match.darts]}`;

  const submit = (event) => {
    event.preventDefault();
    if (read && read.result !== RESULT.out) onSubmit(Number(entry));
  };

  return (
    <form className="total" onSubmit={submit}>
      <label>
        <span className="eyebrow">Total for {what}</span>
        <input
          autoFocus
          inputMode="numeric"
          autoComplete="off"
          value={entry}
          onChange={(event) => setEntry(event.target.value.replace(/\D/g, "").slice(0, 3))}
        />
      </label>

      {entry !== "" && !read && (
        <p className="total__error" role="alert">
          {entry} can’t be scored with {match.darts === 1 ? "one dart" : `${match.darts} darts`}.
        </p>
      )}
      {read?.result === RESULT.out && <p className="note">Game shot. Which dart was it?</p>}

      <div className="total__actions">
        {read?.result === RESULT.out ? (
          read.outIn.map((used) => (
            <button key={used} type="button" className="button button--primary" onClick={() => onSubmit(Number(entry), used)}>
              Dart {DARTS_PER_TURN - match.darts + used}
            </button>
          ))
        ) : (
          <button type="submit" className="button button--primary" disabled={!read}>
            {read?.result === RESULT.bust ? "Bust" : read ? `Leave ${read.left}` : "Enter"}
          </button>
        )}
        <button type="button" className="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default TotalEntry;
