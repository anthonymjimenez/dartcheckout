import { useState } from "react";
import { isFinished } from "../../domain/turn";
import { isPlayableScore } from "../../domain/rules";
import Dartboard from "../../shared/board/Dartboard";
import DartsPicker from "../../shared/DartsPicker";
import { PHONE, useMediaQuery } from "../../shared/useMediaQuery";
import { getAdvice, useTurn } from "./CheckoutProvider";
import AimPath from "./AimPath";
import CheckoutIntro, { EXAMPLE } from "./CheckoutIntro";
import Keypad from "./Keypad";
import OutcomeLegend from "./OutcomeLegend";
import ScoreField from "./ScoreField";
import ShotDetails from "./ShotDetails";
import StrayPanel from "./StrayPanel";
import TurnStrip from "./TurnStrip";
import { describeDart } from "./describe";
import "./CheckoutPage.css";

const boardHint = (turn, playable) => {
  if (isFinished(turn)) return "Checked out.";
  return playable ? "Tap where your dart landed" : "Enter a score to see your shot";
};

const CheckoutPage = () => {
  const { turn, started, actions } = useTurn();
  const isPhone = useMediaQuery(PHONE);
  const [typing, setTyping] = useState(false);
  // A picked alternative only applies to the score and darts it was picked for.
  const [picked, setPicked] = useState(null);

  const position = `${turn.score}/${turn.darts}`;
  const advice = getAdvice(turn, picked?.position === position ? picked.aim : null);
  const finished = isFinished(turn);
  const playable = !finished && isPlayableScore(turn.score);

  if (isPhone && typing) {
    return (
      <Keypad
        darts={finished ? undefined : turn.darts}
        onCancel={() => setTyping(false)}
        onSubmit={(score, darts) => {
          actions.enterScore(score, darts);
          setTyping(false);
        }}
      />
    );
  }

  const startNext = () => {
    actions.restart();
    if (isPhone) setTyping(true);
  };

  // The entry column is the same in both, so typing a first score doesn't move it.
  return (
    <div className={`checkout${started ? "" : " checkout--intro"}`}>
      {!started && (
        <CheckoutIntro onTry={() => actions.enterScore(EXAMPLE.score, EXAMPLE.darts)} />
      )}

      <section className="checkout__entry" aria-label="Your shot">
        {!started && isPhone ? (
          <button type="button" className="button button--primary checkout__start" onClick={() => setTyping(true)}>
            Enter what you have left
          </button>
        ) : (
          <div className="checkout__score">
            <ScoreField
              score={turn.score}
              compact={isPhone}
              label={started ? undefined : "What do you have left?"}
              onChange={(score) => actions.enterScore(score, finished ? 3 : undefined)}
              onOpenKeypad={() => setTyping(true)}
            />
            {finished ? (
              <button type="button" className="button button--primary checkout__restart" onClick={startNext}>
                New checkout
              </button>
            ) : (
              <DartsPicker value={turn.darts} onChange={actions.setDarts} />
            )}
          </div>
        )}

        {started ? (
          <>
            <TurnStrip turn={turn} onUndo={actions.undo} />
            <AimPath shot={advice?.shot} finished={finished} />
          </>
        ) : (
          !isPhone && (
            <p className="checkout__hint">
              Type your score and pick how many darts you have. After each throw, click where it
              landed and you’ll see your next shot.
            </p>
          )
        )}
      </section>

      {started && (
        <section className="checkout__board" aria-label="Board">
          <Dartboard
            analysis={advice?.analysis}
            darts={turn.thrown}
            onDart={playable ? actions.land : undefined}
            describe={playable ? (dart) => describeDart(turn, dart) : undefined}
            label={playable ? `Dartboard, ${turn.score} left. Select where your dart landed` : "Dartboard"}
            hint={boardHint(turn, playable)}
          />
          {advice && <OutcomeLegend nextTurn={advice.analysis.nextTurn} />}
        </section>
      )}

      {started && advice && (
        <>
          <StrayPanel analysis={advice.analysis} onLand={actions.land} />
          <ShotDetails
            score={turn.score}
            darts={turn.darts}
            {...advice}
            onPick={(aim) => setPicked({ position, aim })}
          />
        </>
      )}
    </div>
  );
};

export default CheckoutPage;
