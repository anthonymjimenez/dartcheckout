import { formatAims, shortName } from "../../domain/darts";
import "./AimPath.css";

const AimPath = ({ shot, finished }) => {
  if (!shot) return <p className="aim aim--empty">{finished ? "Game shot" : "Your shot shows here"}</p>;

  const [, ...rest] = shot.path;

  return (
    <div className="aim">
      <div className="aim__heading">
        <span className="eyebrow">Aim</span>
        <span className="aim__source">{shot.source}</span>
      </div>
      <ol className="aim__path">
        <li className="aim__first" data-split={shot.aims.length > 1 || undefined}>
          {formatAims(shot.aims)}
        </li>
        {rest.map((dart, index) => (
          <li key={index}>{shortName(dart)}</li>
        ))}
      </ol>
    </div>
  );
};

export default AimPath;
