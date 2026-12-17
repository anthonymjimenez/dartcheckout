const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

const LegResult = ({ match, players, onNextLeg, onRematch, onNewMatch }) => {
  const { legWinner, winner, leg } = match;
  const over = winner !== null;

  return (
    <section className="leg-result" aria-live="polite">
      <h1 className="leg-result__title">
        {over ? "Match" : "Leg"}: {players[legWinner].name}
      </h1>

      <ul className="leg-result__players">
        {players.map(({ name }, index) => {
          const { darts, toFinish } = leg[index];
          const won = index === legWinner;
          return (
            <li key={index}>
              <strong>{name}</strong>
              <span>
                {toFinish === null
                  ? "Didn’t get to a finish"
                  : `On a finish after ${plural(toFinish, "dart")}`}
                {toFinish !== null &&
                  (won
                    ? `, out ${plural(darts - toFinish, "dart")} later (${darts} in all)`
                    : `, then ${plural(darts - toFinish, "dart")} without taking it out`)}
                .
              </span>
            </li>
          );
        })}
      </ul>

      <div className="leg-result__actions">
        {over ? (
          <>
            <button type="button" className="button button--primary" onClick={onRematch}>
              Rematch
            </button>
            <button type="button" className="button" onClick={onNewMatch}>
              New match
            </button>
          </>
        ) : (
          <button type="button" className="button button--primary" onClick={onNextLeg}>
            Next leg
          </button>
        )}
      </div>
    </section>
  );
};

export default LegResult;
