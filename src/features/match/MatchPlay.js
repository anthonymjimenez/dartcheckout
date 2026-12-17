import { useState } from "react";
import { planDart } from "../../domain/plan";
import Dartboard from "../../shared/board/Dartboard";
import AimPath from "../checkout/AimPath";
import OutcomeLegend from "../checkout/OutcomeLegend";
import ShotDetails from "../checkout/ShotDetails";
import StrayPanel from "../checkout/StrayPanel";
import TurnStrip from "../checkout/TurnStrip";
import { describeDart } from "../checkout/describe";
import LegResult from "./LegResult";
import MatchOptions from "./MatchOptions";
import PhaseSteps from "./PhaseSteps";
import PlanLegend from "./PlanLegend";
import Scoreboard from "./Scoreboard";
import TotalEntry from "./TotalEntry";
import { describeNextDart, describeTurn, summariseScoring } from "./describe";

const MatchPlay = ({ config, match, canUndo, actions }) => {
  const { players } = config;
  const { current, darts, thrown, legWinner } = match;
  const player = players[current];
  const score = match.scores[current];
  const position = `${current}/${score}/${darts}/${player.home}`;

  // Both only apply to the dart they were chosen for.
  const [picked, setPicked] = useState(null);
  const [typingAt, setTypingAt] = useState(null);

  const playing = legWinner === null;
  const typing = playing && typingAt === position;
  const plan =
    playing &&
    planDart(score, darts, player.home, picked?.position === position ? picked.aim : "");

  const addTotal = (points, used) => {
    actions.addTotal(points, used);
    setTypingAt(null);
  };

  const whose = players.length > 1 ? `${player.name}: tap` : "Tap";

  return (
    <div className="checkout match" data-players={players.length}>
      <h1 className="visually-hidden">Match</h1>
      <section className="checkout__entry" aria-label="This turn">
        <Scoreboard match={match} players={players} />
        {playing && <PhaseSteps phase={plan.phase} />}
        <TurnStrip
          turn={{ thrown, darts }}
          message={describeTurn(match, players)}
          canUndo={canUndo}
          onUndo={actions.undo}
        />

        {!playing && (
          <LegResult
            match={match}
            players={players}
            onNextLeg={actions.nextLeg}
            onRematch={() => actions.start(config)}
            onNewMatch={actions.end}
          />
        )}
        {typing && (
          <TotalEntry key={position} match={match} onSubmit={addTotal} onCancel={() => setTypingAt(null)} />
        )}
        {playing && !typing && (
          <div className="match__plan">
            <AimPath
              shot={plan.shot.setup ? { ...plan.shot, source: "Your plan" } : plan.shot}
            />
            {plan.shot.setup && (
              <p className="match__why" aria-live="polite">
                {plan.shot.note}
              </p>
            )}
            <button type="button" className="button match__type" onClick={() => setTypingAt(position)}>
              Type the total instead
            </button>
          </div>
        )}
      </section>

      <section className="checkout__board" aria-label="Board">
        <Dartboard
          analysis={plan ? plan.analysis : undefined}
          darts={thrown.filter(({ point }) => point)}
          onDart={playing && !typing ? actions.land : undefined}
          describe={playing && !typing ? (dart) => describeDart({ score, darts }, dart) : undefined}
          label={playing ? `Dartboard. ${player.name}, ${score} left` : "Dartboard"}
          hint={playing ? `${whose} where the dart landed` : "Game shot"}
        />
        {playing && (plan.scoring ? <PlanLegend /> : <OutcomeLegend nextTurn={plan.analysis.nextTurn} />)}
      </section>

      {playing && (
        <>
          <StrayPanel
            analysis={plan.analysis}
            onLand={typing ? undefined : actions.land}
            {...(plan.scoring && {
              summary: summariseScoring(plan.phase, player.home, plan.analysis),
              followUp: describeNextDart(player.home),
            })}
          />
          <div className="details match__details">
            {!plan.shot.setup && (
              <ShotDetails
                score={score}
                darts={darts}
                shots={plan.shots}
                shot={plan.shot}
                practice={false}
                onPick={(aim) => setPicked({ position, aim })}
              />
            )}
            <MatchOptions
              key={current}
              player={player}
              onHome={(home) => actions.setHome(current, home)}
              onEnd={actions.end}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default MatchPlay;
