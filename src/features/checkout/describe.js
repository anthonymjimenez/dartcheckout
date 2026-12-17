import { MISS, longName, shortName } from "../../domain/darts";
import { findOut } from "../../domain/recommend";
import { DARTS_PER_TURN, throwDart } from "../../domain/rules";
import { EVENTS } from "../../domain/turn";

const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

/** The readout under the board while pointing at a dart. */
export const describeDart = ({ score, darts }, dart) => {
  const { left, finished, bust } = throwDart(score, dart);
  const name = longName(dart);

  if (finished) return `${name}: game shot`;
  if (bust) return `${name}: bust`;
  if (darts === 1) return `${name} leaves ${left} for next turn`;
  return `${name} leaves ${left}, ${plural(darts - 1, "dart")} in hand`;
};

const EVENT_TEXT = {
  [EVENTS.landed]: (name, { score }) => `${name}. ${score} left.`,
  [EVENTS.turnOver]: (name, { score }) => `${name}. Next turn on ${score}.`,
  [EVENTS.finished]: (name) => `${name}. Game shot!`,
  [EVENTS.bust]: (name, { score }) =>
    score === null
      ? "Bust. Enter the score you started the turn on."
      : `Bust. Back to ${score}.`,
};

export const describeEvent = (turn) => {
  if (!turn.event) return "";
  const { type, dart } = turn.event;
  return EVENT_TEXT[type](dart === MISS ? "Missed" : shortName(dart), turn);
};

/** What to throw after a landing. */
export const describeFollowUp = ({ left, outcome }, { darts, nextTurn }) => {
  if (outcome === "out") return "Game shot";
  if (outcome === "bust") return "Bust";
  if (outcome === "gone") return nextTurn ? "No finish" : "No out";

  const next = findOut(left, nextTurn ? DARTS_PER_TURN : darts - 1);
  return next ? next.path.map(shortName).join(" ") : "Set up";
};
