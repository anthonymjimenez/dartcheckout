import { useState } from "react";
import { SCORING_NUMBERS } from "../../domain/setup";
import Choice from "./Choice";

const NUMBER_OPTIONS = SCORING_NUMBERS.map((value) => ({ value, label: String(value) }));

const MatchOptions = ({ player, onHome, onEnd }) => {
  // Ending throws the match away, so it takes two taps.
  const [ending, setEnding] = useState(false);

  return (
    <div className="match-options">
      <p className="eyebrow">{player.name}: score on</p>
      <Choice label={`${player.name}: score on`} options={NUMBER_OPTIONS} value={player.home} onChange={onHome} />
      {ending ? (
        <div className="match-options__confirm">
          <p>End the match and lose this score?</p>
          <button type="button" className="button" onClick={onEnd}>
            End it
          </button>
          <button type="button" className="button" onClick={() => setEnding(false)}>
            Keep playing
          </button>
        </div>
      ) : (
        <button type="button" className="button match-options__end" onClick={() => setEnding(true)}>
          End match
        </button>
      )}
    </div>
  );
};

export default MatchOptions;
