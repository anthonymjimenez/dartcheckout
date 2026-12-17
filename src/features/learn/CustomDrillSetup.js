import { useState } from "react";
import { CUSTOM, RANGE_OPTIONS, resolveSelection } from "./rangeSelection";

const toggle = (items, item) =>
  items.includes(item) ? items.filter((i) => i !== item) : [...items, item];

const BOUNDS = [
  { key: "start", label: "From" },
  { key: "end", label: "To" },
];

const CustomDrillSetup = ({ open, onStart }) => {
  const [selectedIds, setSelectedIds] = useState([]);
  const [bounds, setBounds] = useState({ start: "", end: "" });
  const [error, setError] = useState(null);

  if (!open) return null;

  const start = (event) => {
    event.preventDefault();
    const result = resolveSelection(selectedIds, bounds);
    setError(result.error ?? null);
    if (result.ranges) onStart(result.ranges);
  };

  return (
    <form className="drill-setup" onSubmit={start} noValidate>
      <div className="drill-setup__ranges">
        {RANGE_OPTIONS.map(({ id, label }) => (
          <label key={id}>
            <input
              type="checkbox"
              checked={selectedIds.includes(id)}
              onChange={() => setSelectedIds((ids) => toggle(ids, id))}
            />
            {label}
          </label>
        ))}
      </div>
      {selectedIds.includes(CUSTOM) && (
        <div className="drill-setup__bounds">
          {BOUNDS.map(({ key, label }) => (
            <label key={key}>
              {label}
              <input
                inputMode="numeric"
                value={bounds[key]}
                onChange={(event) => setBounds({ ...bounds, [key]: event.target.value })}
              />
            </label>
          ))}
        </div>
      )}
      {error && (
        <p className="drill-setup__error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="button">
        Start drill
      </button>
    </form>
  );
};

export default CustomDrillSetup;
