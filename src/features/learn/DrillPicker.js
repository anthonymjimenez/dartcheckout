import { useState } from "react";
import { DRILLS } from "./drills";
import "./DrillPicker.css";

const DrillPicker = ({ activeId, onStart }) => {
  const [openId, setOpenId] = useState(null);

  const select = (drill) => {
    setOpenId(drill.Setup && drill.id !== openId ? drill.id : null);
    if (drill.ranges) onStart(drill, drill.ranges);
  };

  return (
    <div className="drills">
      <h2 className="eyebrow">Random drill</h2>
      <div className="drills__options">
        {DRILLS.map((drill) => (
          <button
            key={drill.id}
            type="button"
            className="button"
            aria-pressed={drill.id === activeId}
            aria-expanded={drill.Setup ? drill.id === openId : undefined}
            onClick={() => select(drill)}
          >
            {drill.label}
          </button>
        ))}
      </div>
      {/* Setups stay mounted while closed so they keep what was entered. */}
      {DRILLS.map(
        (drill) =>
          drill.Setup && (
            <drill.Setup
              key={drill.id}
              open={drill.id === openId}
              onStart={(ranges) => {
                setOpenId(null);
                onStart(drill, ranges);
              }}
            />
          )
      )}
    </div>
  );
};

export default DrillPicker;
