import { EVENT, FIRST_TO, replay } from "../../domain/match";
import { SCORING_NUMBERS } from "../../domain/setup";

const KEY = "dart-counter:match:v1";

const isValid = ({ config, events }) =>
  FIRST_TO.includes(config.firstTo) &&
  [1, 2].includes(config.players.length) &&
  config.players.every(
    ({ name, home }) => typeof name === "string" && SCORING_NUMBERS.includes(home)
  ) &&
  events.every(({ type }) => Object.values(EVENT).includes(type));

/** @returns {{config: object, events: object[]} | null} A saved match, if it still makes sense. */
export const loadMatch = () => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY));
    if (!saved || !isValid(saved)) return null;
    replay(saved.config, saved.events); // Throws if it can't be played back
    return saved;
  } catch {
    return null;
  }
};

export const saveMatch = (saved) => {
  try {
    if (saved) window.localStorage.setItem(KEY, JSON.stringify(saved));
    else window.localStorage.removeItem(KEY);
  } catch {
    // Storage can be blocked. The match still plays, it just isn't kept on reload.
  }
};
