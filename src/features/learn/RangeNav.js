import { useEffect, useRef } from "react";
import { RANGES, formatRange } from "../../data";

const RangeNav = ({ current, onPick }) => {
  const list = useRef(null);

  // On a phone the ranges scroll sideways, so keep the current one in sight.
  useEffect(() => {
    const strip = list.current;
    const active = strip.querySelector('[aria-pressed="true"]');
    if (!active || strip.scrollWidth <= strip.clientWidth) return;
    strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
  }, [current]);

  return (
    <nav className="ranges" aria-label="Ranges">
      <h2 className="eyebrow ranges__title">Quiz range</h2>
      <div className="ranges__list" ref={list}>
        {RANGES.map((range) => (
          <button key={range.min} type="button" aria-pressed={range === current} onClick={() => onPick(range)}>
            {formatRange(range)}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default RangeNav;
