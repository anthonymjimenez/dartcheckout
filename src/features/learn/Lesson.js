import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatRange } from "../../data";
import { MISS, formatAims, longName } from "../../domain/darts";
import { getShots } from "../../domain/recommend";
import { analyseAim, summarise } from "../../domain/strays";
import Dartboard from "../../shared/board/Dartboard";
import { useTurn } from "../checkout/CheckoutProvider";
import { scoresIn } from "./lessons";
import { getChoices, getVerdict, isSameAim, shotFromAim } from "./quiz";

const IN_WORDS = { 2: "Two darts", 3: "Three darts" };

const describeAim = (dart) => (dart === MISS ? "Off the board" : `Aim at ${longName(dart).toLowerCase()}`);

const ComparedBoard = ({ title, side: { shot, analysis }, onAim }) => {
  const { count, unit } = summarise(analysis);
  const name = formatAims(shot.aims);

  return (
    <div className="compare__side">
      <div className="compare__heading">
        <p className="compare__title">{title}</p>
        <p className="compare__aim">{name}</p>
        <p className="compare__count">{count}</p>
        <p className="compare__unit">{unit}</p>
      </div>
      <Dartboard analysis={analysis} onDart={onAim} label={`${title}: ${name}, ${count} ${unit}`} />
    </div>
  );
};

const Lesson = ({ score, darts, range, drill, onNext }) => {
  const navigate = useNavigate();
  const { actions } = useTurn();
  const [choice, setChoice] = useState(null);

  const [answer] = getShots(score, darts);
  const withAnalysis = (shot) => ({ shot, analysis: analyseAim({ score, darts, aims: shot.aims }) });

  const book = withAnalysis(answer);
  const mine = choice && withAnalysis(choice);
  const correct = choice && isSameAim(choice, answer);
  const verdict = mine && getVerdict(mine, book);
  const { count, text } = summarise(book.analysis);

  const aimAt = (dart) => {
    if (dart !== MISS) setChoice(shotFromAim(score, darts, dart));
  };

  const stateOf = (option) => {
    if (!choice) return undefined;
    if (isSameAim(option, answer)) return "answer";
    return isSameAim(option, choice) ? "picked" : undefined;
  };

  const scores = scoresIn(range, darts);

  const openInCheckout = () => {
    actions.enterScore(score, darts);
    navigate("/");
  };

  return (
    <>
      <section className="question">
        <div className="question__prompt">
          <p>{IN_WORDS[darts]}. Where do you aim first?</p>
          <span>{drill ? `${drill.label} drill` : `${scores.indexOf(score) + 1} of ${scores.length}`}</span>
        </div>
        <h1 className="question__score">{score}</h1>
        <div className="question__choices">
          {getChoices(score, darts).map((option) => (
            <button key={option.aims.join()} type="button" data-state={stateOf(option)} onClick={() => setChoice(option)}>
              {formatAims(option.aims)}
            </button>
          ))}
        </div>
      </section>

      <section className="study" aria-label="Where it can stray">
        {choice ? (
          <>
            <div className={`compare${correct ? " compare--single" : ""}`}>
              {!correct && <ComparedBoard title="Your aim" side={mine} onAim={aimAt} />}
              <ComparedBoard title="The practical shot" side={book} onAim={aimAt} />
            </div>
            <p className="study__key">
              Easy out: finishes this turn with no further treble or bull. Tap either board to try another aim.
            </p>
          </>
        ) : (
          <div className="study__pick">
            <Dartboard
              onDart={aimAt}
              describe={describeAim}
              label={`Dartboard, ${score} left. Select where you would aim`}
              hint="Pick a target, here or above, to see where its misses land"
            />
          </div>
        )}
      </section>

      {verdict && (
        <section className="answer" aria-live="polite">
          <h2 className="answer__title">{verdict.title}</h2>
          <p>{verdict.reason || `${count} ${text}.`}</p>
          {answer.note && <p className="note">{answer.note}</p>}
          <div className="answer__actions">
            <button type="button" className="button button--primary" onClick={onNext}>
              Next number
            </button>
            <button type="button" className="button" onClick={openInCheckout}>
              Open in Checkout
            </button>
          </div>
        </section>
      )}

      <section className="range-guide">
        <h2>Playing the {formatRange(range)} range</h2>
        <p className="guide">{range.info}</p>
      </section>
    </>
  );
};

export default Lesson;
