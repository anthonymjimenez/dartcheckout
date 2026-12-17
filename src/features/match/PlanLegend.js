// The board's colors while there's scoring still to do.
const SHOWN = [
  { outcome: "open", label: "Still scoring" },
  { outcome: "good", label: "On a finish" },
];

const PlanLegend = () => (
  <ul className="legend">
    {SHOWN.map(({ outcome, label }) => (
      <li key={outcome} data-outcome={outcome}>
        {label}
      </li>
    ))}
  </ul>
);

export default PlanLegend;
