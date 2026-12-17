import { PHASES } from "../../domain/plan";

const PhaseSteps = ({ phase }) => (
  <ol className="phases" aria-label="Where you are in the leg">
    {Object.entries(PHASES).map(([id, { label }]) => (
      <li key={id} aria-current={id === phase ? "step" : undefined}>
        {label}
      </li>
    ))}
  </ol>
);

export default PhaseSteps;
