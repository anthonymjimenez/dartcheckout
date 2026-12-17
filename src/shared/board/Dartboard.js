import { memo } from "react";
import {
  BOARD_ORDER,
  DOUBLE_BULL,
  MISS,
  SINGLE_BULL,
} from "../../domain/darts";
import {
  BULL_RADIUS,
  LABEL_RADIUS,
  NUMBER_RADIUS,
  SEGMENTS,
  SURROUND_RADIUS,
  VIEW_RADIUS,
  angleOf,
  pointAt,
  targetOf,
} from "./geometry";
import { useBoardInput } from "./useBoardInput";
import "./Dartboard.css";

const VIEW_BOX = [-VIEW_RADIUS, -VIEW_RADIUS, VIEW_RADIUS * 2, VIEW_RADIUS * 2].join(" ");

const BULLS = [
  { dart: SINGLE_BULL, tone: "odd" },
  { dart: DOUBLE_BULL, tone: "even" },
];

const Numbers = memo(() =>
  BOARD_ORDER.map((number) => (
    <text key={number} className="board__number" {...pointAt(NUMBER_RADIUS, angleOf(number))}>
      {number}
    </text>
  ))
);

const LeaveLabel = ({ number, landing: { left, outcome } }) => (
  <text
    className="board__leave"
    data-outcome={outcome}
    {...pointAt(LABEL_RADIUS, angleOf(number))}
  >
    {{ out: "out", bust: "×" }[outcome] ?? left}
  </text>
);

/**
 * @param analysis From analyseAim. Lights up where the aim can stray.
 * @param onDart Called with (dart, point). Leave out for a static board.
 * @param darts Darts already thrown, drawn on the board with their number.
 * @param describe Turns the dart under the pointer into the readout text.
 */
const Dartboard = ({ analysis, onDart, darts = [], label, hint, describe }) => {
  const { preview, pointed, handlers } = useBoardInput({
    onDart,
    startAt: analysis?.aims[0],
  });

  const landings = new Map(analysis?.landings.map((landing) => [landing.dart, landing]));
  const areaProps = (dart) => ({
    "data-dart": dart,
    "data-outcome": landings.get(dart)?.outcome,
    "data-preview": preview === dart || undefined,
  });

  return (
    <figure className="board">
      <svg
        viewBox={VIEW_BOX}
        className={`board__face${analysis ? " board__face--aimed" : ""}`}
        role={onDart ? "application" : "img"}
        tabIndex={onDart ? 0 : undefined}
        data-pointed={pointed || undefined}
        aria-label={onDart ? `${label}. Arrow keys move, Enter selects.` : label}
        {...handlers}
      >
        <circle className="board__surround" r={SURROUND_RADIUS} {...areaProps(MISS)} />

        {SEGMENTS.map(({ id, dart, tone, ring, path }) => (
          <path key={id} d={path} className={`board__area board__${ring}--${tone}`} {...areaProps(dart)} />
        ))}
        {BULLS.map(({ dart, tone }) => (
          <circle key={dart} r={BULL_RADIUS[dart]} className={`board__area board__ring--${tone}`} {...areaProps(dart)} />
        ))}

        <Numbers />
        {BOARD_ORDER.map(
          (number) =>
            landings.has(`S${number}`) && (
              <LeaveLabel key={number} number={number} landing={landings.get(`S${number}`)} />
            )
        )}

        {analysis?.aims.map((aim) => {
          const { x, y, size } = targetOf(aim);
          return <circle key={aim} className="board__aim" cx={x} cy={y} r={size} />;
        })}
        {darts.map(({ point, number }) => (
          <g key={number} className="board__dart" transform={`translate(${point.x} ${point.y})`}>
            <circle r="9" />
            <text>{number}</text>
          </g>
        ))}
      </svg>

      {(hint || describe) && (
        <figcaption className="board__readout" aria-live="polite">
          {preview && describe ? describe(preview) : hint}
        </figcaption>
      )}
    </figure>
  );
};

export default Dartboard;
