import { MISS, neighboursOf, shortName, valueOf } from "../../domain/darts";
import { RESULT } from "../../domain/match";
import { getShots } from "../../domain/recommend";
import { DARTS_PER_TURN } from "../../domain/rules";

/** The line in the turn strip: this turn so far, or else how the last one went. */
export const describeTurn = ({ lastTurn, thrown, legWinner }, players) => {
  if (legWinner !== null) return "Game shot!";
  if (thrown.length) {
    const points = thrown.reduce((sum, { dart }) => sum + valueOf(dart), 0);
    const { dart } = thrown[thrown.length - 1];
    return `${dart === MISS ? "Missed" : shortName(dart)}. ${points} so far.`;
  }
  if (!lastTurn) return "";

  const { player, points, left, result } = lastTurn;
  const who = players.length > 1 ? `${players[player].name}: ` : "";
  return result === RESULT.bust ? `${who}bust, back to ${left}.` : `${who}${points}, ${left} left.`;
};

/** While scoring: what the next dart would be after each landing. */
export const describeNextDart = (home) => ({ left, outcome }, { darts }) => {
  if (outcome === "bust") return "Bust";
  const ready = outcome === "good";
  if (darts === 1) {
    return ready ? getShots(left, DARTS_PER_TURN, home)[0].path.map(shortName).join(" ") : "";
  }
  return getShots(left, darts - 1, home)[0].path.map(shortName).join(" ");
};

/** The headline beside the board while scoring. */
export const summariseScoring = (phase, home, { landings, total }) => {
  if (phase === "score") {
    const [left, right] = neighboursOf(home);
    const [theirLeft, theirRight] = neighboursOf(home === 19 ? 20 : 19);
    return {
      count: `${Math.max(left, right)} & ${Math.min(left, right)}`,
      text: `are the singles either side of ${home}`,
      detail:
        home === 19
          ? `Off 20 they would be ${theirLeft} and ${theirRight}`
          : "If you keep landing in them, switch to 19",
    };
  }

  const ready = landings.filter(({ outcome }) => outcome === "good").length;
  return {
    count: `${ready} of ${total}`,
    text: "landings are already on a finish for next turn",
    detail: "If not, your last dart sets it up",
  };
};
