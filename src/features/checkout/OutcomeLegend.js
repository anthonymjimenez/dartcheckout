import { OUTCOMES } from "../../domain/strays";
import "./OutcomeLegend.css";

const ALL = ["good", "hard", "gone", "bust"];

const OutcomeLegend = ({ nextTurn }) => (
  <ul className="legend">
    {ALL.map((outcome) => {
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
