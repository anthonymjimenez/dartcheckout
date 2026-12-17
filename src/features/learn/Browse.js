import { formatRange } from "../../data";
import DrillPicker from "./DrillPicker";

const Browse = ({ range, scores, current, drill, onPick, onStartDrill }) => (
  <div className="learn__browse">
    <h2 className="eyebrow">Choose a question from {formatRange(range)}</h2>
    <div className="numbers">
      {scores.map((score) => (
        <button key={score} type="button" aria-pressed={score === current} onClick={() => onPick(score)}>
          {score}
        </button>
      ))}
    </div>
    <DrillPicker activeId={drill?.id} onStart={onStartDrill} />
  </div>
);

export default Browse;
