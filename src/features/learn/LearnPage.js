import { useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { findRange } from "../../data";
import { DARTS_PER_TURN } from "../../domain/rules";
import Browse from "./Browse";
import Lesson from "./Lesson";
import QuizHeader from "./QuizHeader";
import RangeNav from "./RangeNav";
import { learnPath } from "./learnPath";
import { readLesson, scoresIn } from "./lessons";
import { drawScore } from "./random";
import "./LearnPage.css";

// The URL holds the question, so any finish can be linked to.
const LearnPage = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { score: scoreParam } = useParams();
  const { score, darts } = readLesson(scoreParam, params.get("darts"));
  const range = findRange(score);

  const [drill, setDrill] = useState(null);
  // Counts questions, so a repeated score still starts unanswered.
  const [round, setRound] = useState(0);
  const [tally, setTally] = useState({ correct: 0, answered: 0 });

  const mark = (right) =>
    setTally(({ correct, answered }) => ({
      correct: correct + (right ? 1 : 0),
      answered: answered + 1,
    }));

  const ask = (nextScore, nextDarts) => {
    setRound((count) => count + 1);
    navigate(learnPath(nextScore, nextDarts));
  };

  const startDrill = ({ id, label, darts: drillDarts }, ranges) => {
    const pools = ranges
      .map((each) => scoresIn(each, drillDarts))
      .filter((pool) => pool.length);
    setDrill({ id, label, darts: drillDarts, pools });
    ask(drawScore(pools, score), drillDarts);
  };

  const next = () => {
    if (drill) return ask(drawScore(drill.pools, score), drill.darts);
    const scores = scoresIn(range, darts);
    ask(scores[(scores.indexOf(score) + 1) % scores.length], darts);
  };

  const pickRange = (picked) => {
    setDrill(null);
    ask(scoresIn(picked)[0], DARTS_PER_TURN);
  };

  const pickScore = (picked) => {
    setDrill(null);
    ask(picked, darts);
  };

  return (
    <div className="learn">
      <QuizHeader {...tally} />
      <RangeNav current={range} onPick={pickRange} />
      <Lesson
        key={`${score}/${darts}/${round}`}
        score={score}
        darts={darts}
        range={range}
        drill={drill}
        onAnswer={mark}
        onNext={next}
      />
      <Browse
        range={range}
        scores={scoresIn(range, darts)}
        current={score}
        drill={drill}
        onPick={pickScore}
        onStartDrill={startDrill}
      />
    </div>
  );
};

export default LearnPage;
