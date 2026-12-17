import { averageOf } from "../../domain/match";

const Scoreboard = ({ match, players }) => (
  <ul className="scoreboard" aria-label="Score">
    {players.map(({ name }, index) => {
      const average = averageOf(match.totals[index]);
      const upNow = match.legWinner === null && match.current === index;

      return (
        <li key={index} className="scoreboard__player" aria-current={upNow || undefined}>
          <p className="scoreboard__name">
            <span>{name}</span>
            <span>
              {match.legsWon[index]} of {match.firstTo}
            </span>
          </p>
          <p className="scoreboard__score">{match.scores[index]}</p>
          <p className="scoreboard__average">
            {average === null ? "No darts yet" : `${average.toFixed(1)} average`}
          </p>
        </li>
      );
    })}
  </ul>
);

export default Scoreboard;
