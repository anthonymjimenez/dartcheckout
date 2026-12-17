import { useState } from "react";
import {
  DARTS_PER_TURN,
  MAX_SCORE,
  MIN_SCORE,
  isPlayableScore,
} from "../../domain/rules";
import DartsPicker from "../../shared/DartsPicker";
import "./Keypad.css";

const digit = (value) => ({ label: value, press: (entry) => (entry + value).slice(0, 3) });

const KEYS = [
  ...["1", "2", "3", "4", "5", "6", "7", "8", "9"].map(digit),
  { label: "Clear", press: () => "" },
  digit("0"),
  { label: "Delete", press: (entry) => entry.slice(0, -1) },
];

const Keypad = ({ darts = DARTS_PER_TURN, onSubmit, onCancel }) => {
  const [entry, setEntry] = useState("");
  const [inHand, setInHand] = useState(darts);

  const valid = isPlayableScore(Number(entry));

  return (
    <section className="keypad" aria-label="Enter your score">
      <div className="keypad__heading">
        <h1 className="eyebrow">What do you have left?</h1>
        <button type="button" className="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
      <output className="keypad__entry">{entry || "\u00a0"}</output>
      <p className="note">
        {!entry || valid ? "Type the score you have left" : `Enter a score from ${MIN_SCORE} to ${MAX_SCORE}`}
      </p>
      <DartsPicker value={inHand} onChange={setInHand} />
      <div className="keypad__keys">
        {KEYS.map(({ label, press }) => (
          <button key={label} type="button" onClick={() => setEntry(press)} data-word={label.length > 1 || undefined}>
            {label}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="button button--primary keypad__submit"
        disabled={!valid}
        onClick={() => onSubmit(Number(entry), inHand)}
      >
        Show my shot
      </button>
    </section>
  );
};

export default Keypad;
