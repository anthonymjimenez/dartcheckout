import { Link } from "react-router-dom";
import { findRange, formatRange } from "../../data";
import { formatAims } from "../../domain/darts";
import { canFinish } from "../../domain/outs";
import { getWarnings } from "../../domain/recommend";
import { DARTS_PER_TURN } from "../../domain/rules";
import { learnPath } from "../learn/learnPath";
import "./ShotDetails.css";

const ShotDetails = ({ score, darts, shots, shot, onPick, practice = true }) => {
  const range = findRange(score);
  // The quiz asks about two or three darts.
  const lessonDarts = darts === 2 && canFinish(score, 2) ? 2 : DARTS_PER_TURN;

  return (
    <section className="details" aria-label="About this shot">
      {shots.length > 1 && (
        <div className="details__options">
          {shots.map((option) => (
            <button
              key={option.aims.join()}
              type="button"
              className="button"
              aria-pressed={option === shot}
              onClick={() => onPick(option.aims.join())}
            >
              {formatAims(option.aims)} · {option.source}
            </button>
          ))}
        </div>
      )}

      {shot.note && <p className="note">{shot.note}</p>}

      {getWarnings(score).map(({ route, note }) => (
        <p key={route} className="note details__avoid">
          <strong>Avoid {route}.</strong> {note}
        </p>
      ))}

      {range && (
        <details className="details__range">
          <summary>Playing the {formatRange(range)} range</summary>
          <p className="guide">{range.info}</p>
        </details>
      )}

      {practice && canFinish(score, lessonDarts) && (
        <Link className="button details__practice" to={learnPath(score, lessonDarts)}>
          Quiz me on this finish
        </Link>
      )}
    </section>
  );
};

export default ShotDetails;
