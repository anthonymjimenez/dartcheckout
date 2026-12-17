import { RANGES, formatRange } from "../../data";
import { scoresIn } from "./lessons";

export const CUSTOM = "custom";

const LOWEST = RANGES[0].min;
const HIGHEST = RANGES[RANGES.length - 1].max;

export const RANGE_OPTIONS = [
  ...RANGES.map((range) => ({ id: formatRange(range), label: formatRange(range), range })),
  { id: CUSTOM, label: "Your own" },
];

const parseBounds = ({ start, end }) => {
  const min = parseInt(start, 10);
  const max = parseInt(end, 10);
  return min >= LOWEST && max <= HIGHEST && min <= max ? { min, max } : null;
};

/** Turns what the user picked into `{ ranges }` or `{ error }`. */
export const resolveSelection = (selectedIds, bounds) => {
  if (!selectedIds.length) return { error: "Pick at least one range." };

  const ranges = selectedIds.map((id) =>
    id === CUSTOM
      ? parseBounds(bounds)
      : RANGE_OPTIONS.find((option) => option.id === id).range
  );

  if (ranges.includes(null)) {
    return { error: `Enter a start and end between ${LOWEST} and ${HIGHEST}.` };
  }
  if (ranges.every((range) => !scoresIn(range).length)) {
    return { error: "Nothing in that range can be finished in three darts." };
  }
  return { ranges };
};
