import { useState } from "react";
import { FIRST_TO } from "../../domain/match";
import { PHASES } from "../../domain/plan";
import Choice from "./Choice";
import { LEVELS, WHY_HOME } from "./levels";

const NAMES = ["You", "Opponent"];
const PLAYER_COUNTS = [
  { value: 1, label: "Just me" },
  { value: 2, label: "Two players" },
];
const LEG_COUNTS = FIRST_TO.map((value) => ({ value, label: String(value) }));
const LEVEL_OPTIONS = LEVELS.map(({ label, home }) => ({ value: home, label }));

const APPROACH = {
  score: "Aim at your number, 20 or 19, and leave it at that.",
  setUp: "Near a finish, your aim moves only when that dart decides whether you get one.",
  finish: "Take the practical checkout, the one that forgives a stray.",
};

const MatchSetup = ({ onStart }) => {
  const [count, setCount] = useState(2);
  const [firstTo, setFirstTo] = useState(3);
  const [players, setPlayers] = useState(() =>
    NAMES.map((name) => ({ name, home: LEVELS[0].home }))
  );

  const edit = (index, change) =>
    setPlayers(players.map((player, i) => (i === index ? { ...player, ...change } : player)));

  const start = (event) => {
    event.preventDefault();
    onStart({
      firstTo,
      players: players
        .slice(0, count)
        .map(({ name, home }, index) => ({ name: name.trim() || NAMES[index], home })),
    });
  };

  return (
    <div className="match-setup">
      <section className="match-setup__intro">
        <h1 className="match-setup__title">501, thought through</h1>
        <p className="match-setup__lead">
          Every dart gets a plan that allows for where it might stray, from the first one to the
          double.
        </p>
        <ol className="approach">
          {Object.entries(PHASES).map(([id, { label }]) => (
            <li key={id}>
              <strong>{label}</strong>
              <span>{APPROACH[id]}</span>
            </li>
          ))}
        </ol>
      </section>

      <form className="match-setup__form" onSubmit={start}>
        <p className="eyebrow">Players</p>
        <Choice label="Players" options={PLAYER_COUNTS} value={count} onChange={setCount} />

        {players.slice(0, count).map(({ name, home }, index) => (
          <fieldset key={index} className="player-setup">
            <label>
              <span className="eyebrow">Name</span>
              <input
                value={name}
                maxLength={14}
                onChange={(event) => edit(index, { name: event.target.value })}
              />
            </label>
            <p className="eyebrow">Usual three-dart average</p>
            <Choice
              label={`${name || NAMES[index]}: usual three-dart average`}
              options={LEVEL_OPTIONS}
              value={home}
              onChange={(value) => edit(index, { home: value })}
            />
            <p className="note">{WHY_HOME[home]}</p>
          </fieldset>
        ))}

        <p className="eyebrow">First to how many legs</p>
        <Choice label="First to how many legs" options={LEG_COUNTS} value={firstTo} onChange={setFirstTo} />

        <button type="submit" className="button button--primary">
          Start match
        </button>
      </form>
    </div>
  );
};

export default MatchSetup;
