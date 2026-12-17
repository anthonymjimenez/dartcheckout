// A drill has fixed `ranges`, or a `Setup` component that reports them.
import CustomDrillSetup from "./CustomDrillSetup";

export const DRILLS = [
  { id: "twoDart", label: "Two darts", darts: 2, ranges: [{ min: 41, max: 100 }] },
  { id: "threeDart", label: "Three darts", darts: 3, ranges: [{ min: 101, max: 170 }] },
  { id: "custom", label: "Custom", darts: 3, Setup: CustomDrillSetup },
];
