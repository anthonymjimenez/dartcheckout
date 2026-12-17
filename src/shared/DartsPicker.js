import { DARTS_PER_TURN } from "../domain/rules";
import "./DartsPicker.css";

const CHOICES = Array.from({ length: DARTS_PER_TURN }, (_, i) => DARTS_PER_TURN - i);

const DartsPicker = ({ value, onChange }) => (
  <div className="darts-picker" role="group" aria-label="Darts in hand">
    {CHOICES.map((count) => (
      <button key={count} type="button" aria-pressed={count === value} onClick={() => onChange(count)}>
        {count} {count === 1 ? "dart" : "darts"}
      </button>
    ))}
  </div>
);

export default DartsPicker;
