import { OUTCOMES } from "../../domain/strays";
import "./OutcomeLegend.css";

const SHOWN = ["good", "hard", "gone", "bust"];

const OutcomeLegend = ({ nextTurn }) => (
  <ul className="legend">
    {SHOWN.map((outcome) => {
      const { label, nextTurnLabel = label } = OUTCOMES[outcome];
      return (
        <li key={outcome} data-outcome={outcome}>
          {nextTurn ? nextTurnLabel : label}
        </li>
      );
    })}
  </ul>
);

export default OutcomeLegend;
