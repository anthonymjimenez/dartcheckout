import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatRange } from "../../data";
import { MISS, formatAims, longName } from "../../domain/darts";
import { analyseAim, summarise } from "../../domain/strays";
import Dartboard from "../../shared/board/Dartboard";
import { useTurn } from "../checkout/CheckoutProvider";
import Question from "./Question";
import Result from "./Result";
import { findAnswer, getAnswers, getChoices, isSameAim, shotFromAim } from "./quiz";

const describeAim = (dart) =>
  dart === MISS ? "Off the board" : `Answer ${longName(dart).toLowerCase()}`;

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

const Lesson = ({ score, darts, range, drill, onAnswer, onNext }) => {
  const navigate = useNavigate();
  const { actions } = useTurn();
  // The first pick is the one that's marked. After that, the boards are for exploring.
  const [response, setResponse] = useState(null);
  const [explored, setExplored] = useState(null);

  const answers = getAnswers(score, darts);
  const withAnalysis = (shot) => ({ shot, analysis: analyseAim({ score, darts, aims: shot.aims }) });

  const book = withAnalysis(response?.answer ?? answers[0]);
  const compared = explored ?? response?.shot;
  const showsOne = compared && isSameAim(compared, book.shot);

  const answerWith = (shot) => {
    const match = findAnswer(shot, answers);
    setResponse({ shot, answer: match ?? answers[0], correct: Boolean(match) });
    onAnswer(Boolean(match));
  };

  const aimAt = (dart) => {
    if (dart === MISS) return;
    const shot = shotFromAim(score, darts, dart);
    if (response) setExplored(shot);
    else answerWith(shot);
  };

  const openInCheckout = () => {
    actions.enterScore(score, darts);
    navigate("/");
  };

  return (
    <>
      <Question
        score={score}
        darts={darts}
        topic={drill ? `Random: ${drill.label.toLowerCase()}` : `${formatRange(range)} range`}
        choices={getChoices(score, darts)}
        response={response}
        onAnswer={answerWith}
      />

      <section className="study" aria-label="Board">
        {response ? (
          <>
            <div className={`compare${showsOne ? " compare--single" : ""}`}>
              {!showsOne && (
                <ComparedBoard
                  title={explored ? "Also trying" : "Your answer"}
                  side={withAnalysis(compared)}
                  onAim={aimAt}
                />
              )}
              <ComparedBoard title="Correct answer" side={book} onAim={aimAt} />
            </div>
            <p className="study__key">
              Easy out: finishes this turn with no further treble or bull. Tap either board to see
              how another aim compares. It won’t change your result.
            </p>
          </>
        ) : (
          <div className="study__pick">
            <Dartboard
              onDart={aimAt}
              describe={describeAim}
              label={`Dartboard, ${score} left. Select your answer`}
              hint="Pick A, B or C, or tap your answer on the board"
            />
          </div>
        )}
      </section>

      {response && (
        <Result
          correct={response.correct}
          mine={withAnalysis(response.shot)}
          book={book}
          onNext={onNext}
          onOpen={openInCheckout}
        />
      )}

      <section className="range-guide">
        <h2>Playing the {formatRange(range)} range</h2>
        <p className="guide">{range.info}</p>
      </section>
    </>
  );
};

export default Lesson;
