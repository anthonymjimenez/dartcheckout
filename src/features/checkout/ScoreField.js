import { useState } from "react";
import { MAX_SCORE, MIN_SCORE, isPlayableScore } from "../../domain/rules";
import "./ScoreField.css";

const STEPS = [
  { label: "One more", symbol: "+", delta: 1 },
  { label: "One less", symbol: "−", delta: -1 },
];

const parseScore = (text) => {
  const digits = text.replace(/\D/g, "").slice(0, 3);
  return digits ? Number(digits) : null;
};

const ScoreField = ({ score, compact, label = "You’re on", onChange, onOpenKeypad }) => {
  const [focused, setFocused] = useState(false);
  if (compact) {
    return (
      <div className="score score--compact">
        <span className="score__caption">You’re on</span>
        <button
          type="button"
          className="score__value"
          onClick={onOpenKeypad}
          aria-label={`You’re on ${score ?? "nothing yet"}. Change score`}
        >
          {score ?? "–"}
        </button>
      </div>
    );
  }

  // Zero is a game shot, which the turn strip explains.
  // A 1 being typed is usually the start of a bigger number.
  const midEntry = focused && score === 1;
  const invalid = score !== null && score !== 0 && !midEntry && !isPlayableScore(score);

  return (
    <div className="score">
      <label className="eyebrow" htmlFor="score">
        {label}
      </label>
      <div className="score__row">
        <input
          id="score"
          className="score__value"
          inputMode="numeric"
          autoComplete="off"
          value={score ?? ""}
          onFocus={(event) => {
            setFocused(true);
            event.target.select();
          }}
          onBlur={() => setFocused(false)}
          onChange={(event) => onChange(parseScore(event.target.value))}
        />
        <div className="score__steps">
          {STEPS.map(({ label, symbol, delta }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              disabled={!isPlayableScore(score + delta) || !isPlayableScore(score)}
              onClick={() => onChange(score + delta)}
            >
              {symbol}
            </button>
          ))}
        </div>
      </div>
      {invalid && (
        <p className="score__error" role="alert">
          Enter a score from {MIN_SCORE} to {MAX_SCORE}.
        </p>
      )}
    </div>
  );
};

export default ScoreField;
