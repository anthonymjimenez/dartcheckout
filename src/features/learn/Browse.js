import DrillPicker from "./DrillPicker";

const Browse = ({ scores, current, drill, onPick, onStartDrill }) => (
  <div className="learn__browse">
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
