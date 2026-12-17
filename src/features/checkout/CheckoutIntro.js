import { DARTS_PER_TURN } from "../../domain/rules";
import { analyseAim } from "../../domain/strays";
import Dartboard from "../../shared/board/Dartboard";
import "./CheckoutIntro.css";

// One miss on each side, told in words. App.test.js checks them against the engine.
export const EXAMPLE = {
  score: 68,
  darts: DARTS_PER_TURN,
  sides: [
    {
      aim: "T20",
      name: "Treble 20",
      verdict: "Easy to get stuck",
      outcome: "hard",
      miss: "Hit a single 5 or 1 instead and you have 63 or 67 left.",
      then: "Now you need a treble or bull to get out.",
    },
    {
      aim: "T16",
      name: "Treble 16",
      verdict: "Room to miss",
      outcome: "good",
      miss: "Hit a single 8 or 16 instead and you have 60 or 52 left.",
      then: "Now a single and a double gets you out.",
    },
  ],
};

const KEY = [
  { outcome: "good", meaning: "You can get out without a treble or bull" },
  { outcome: "hard", meaning: "You need a treble or bull" },
];

const CheckoutIntro = ({ onTry }) => (
  <>
    <header className="intro">
      <h1 className="intro__title">Stop getting stuck on the checkout.</h1>
      <p className="intro__lead">
        You’re close to winning, one dart strays, and now you need a treble just to finish. Enter
        what you have left to see where to aim, so a miss is less likely to leave you stuck.
      </p>
    </header>

    <section className="example" aria-labelledby="example-title">
      <h2 id="example-title" className="example__title">
        Say you have {EXAMPLE.score} left and three darts. Where do you aim?
      </h2>
      <div className="example__sides">
        {EXAMPLE.sides.map(({ aim, name, verdict, outcome, miss, then }) => (
          <div key={aim} className="example__side" data-outcome={outcome}>
            <p className="example__result">
              <strong>{name}</strong>
              <span>{verdict}</span>
            </p>
            <Dartboard
              analysis={analyseAim({ score: EXAMPLE.score, darts: EXAMPLE.darts, aims: [aim] })}
              label={`Dartboard, aiming at ${name}`}
            />
            <p className="example__story">
              {miss} <strong>{then}</strong>
            </p>
          </div>
        ))}
      </div>
      <ul className="legend">
        {KEY.map(({ outcome, meaning }) => (
          <li key={outcome} data-outcome={outcome}>
            {meaning}
          </li>
        ))}
      </ul>
      <p className="example__key">The numbers on the boards are what you’d have left.</p>
      <button type="button" className="button" onClick={onTry}>
        Try {EXAMPLE.score} on the board
      </button>
    </section>
  </>
);

export default CheckoutIntro;
