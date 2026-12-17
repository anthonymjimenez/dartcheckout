import { parseDart, shortName } from "../../domain/darts";
import { OUTCOMES, summarise } from "../../domain/strays";
import { centreOf } from "../../shared/board/geometry";
import { describeFollowUp } from "./describe";
import "./StrayPanel.css";

const Mark = ({ outcome }) => (
  <span className="strays__mark" data-outcome={outcome} aria-hidden="true">
    {OUTCOMES[outcome].mark}
  </span>
);

const LandingRow = ({ landing, analysis, onLand, followUp }) => {
  const { dart, left, outcome } = landing;
  const showsLeft = outcome !== "out" && outcome !== "bust";

  return (
    <li>
      <button
        type="button"
        className="strays__row"
        disabled={!onLand}
        onClick={() => onLand(dart, centreOf(dart))}
      >
        <Mark outcome={outcome} />
        <span className="strays__dart">{shortName(dart)}</span>
        <span className="strays__left">{showsLeft && `${left} left`}</span>
        <span className="strays__next">{followUp(landing, analysis)}</span>
      </button>
    </li>
  );
};

const SinglesGroup = ({ outcome, landings }) => (
  <li className="strays__group">
    <Mark outcome={outcome} />
    <p>
      <strong>
        {landings.length} {landings.length === 1 ? "single" : "singles"}
      </strong>
      {landings.map(({ dart }) => parseDart(dart).number).join(", ")}
    </p>
  </li>
);

const StrayPanel = ({
  analysis,
  onLand,
  summary = summarise(analysis),
  followUp = describeFollowUp,
}) => {
  const { landings, wide } = analysis;
  const { count, text, detail } = summary;

  // A bull shot has 20 possible singles, so those are grouped by outcome.
  const grouped = (landing) => wide && parseDart(landing.dart).bed === "S";
  const rows = landings.filter((landing) => !grouped(landing));
  const groups = Object.keys(OUTCOMES)
    .map((outcome) => ({
      outcome,
      landings: landings.filter((landing) => grouped(landing) && landing.outcome === outcome),
    }))
    .filter((group) => group.landings.length);

  return (
    <section className="strays" aria-label="If it strays">
      <h2 className="eyebrow strays__title">If it strays</h2>
      <div className="strays__summary">
        <p className="strays__count">{count}</p>
        <div>
          <p className="strays__text">{text}</p>
          <p className="strays__detail">{detail}</p>
        </div>
      </div>
      <ul className="strays__list">
        {rows.map((landing, index) => (
          <LandingRow key={index} landing={landing} analysis={analysis} onLand={onLand} followUp={followUp} />
        ))}
        {groups.map((group) => (
          <SinglesGroup key={group.outcome} {...group} />
        ))}
      </ul>
    </section>
  );
};

export default StrayPanel;
