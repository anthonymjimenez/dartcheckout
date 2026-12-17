import { shortName } from "../../domain/darts";
import { DARTS_PER_TURN } from "../../domain/rules";
import { describeEvent } from "./describe";
import "./TurnStrip.css";

// Always the same height, so the board doesn't move between taps.
const TurnStrip = ({ turn, onUndo }) => {
  const { thrown, darts, previous } = turn;
  // Darts thrown before the player opened the app still count.
  const unseen = DARTS_PER_TURN - darts - thrown.length;
  const slots = [
    ...Array(Math.max(0, unseen)).fill("·"),
    ...thrown.map(({ dart }) => shortName(dart)),
  ];

  return (
    <div className="turn">
      <ol className="turn__slots" aria-label="Darts this turn">
        {Array.from({ length: DARTS_PER_TURN }, (_, index) => (
          <li key={index} data-thrown={index < slots.length || undefined}>
            {slots[index] ?? index + 1}
          </li>
        ))}
      </ol>
      <p className="turn__event" role="status">
        {describeEvent(turn)}
      </p>
      <button type="button" className="button turn__undo" disabled={!previous} onClick={onUndo}>
        Undo
      </button>
    </div>
  );
};

export default TurnStrip;
