import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { EVENT, applyEvent, replay } from "../../domain/match";
import { loadMatch, saveMatch } from "./storage";

const MatchContext = createContext(null);

const ACTIONS = {
  start: (saved, { config }) => ({ config, events: [] }),
  end: () => null,
  undo: (saved) => ({ ...saved, events: saved.events.slice(0, -1) }),
  setHome: (saved, { player, home }) => ({
    ...saved,
    config: {
      ...saved.config,
      players: saved.config.players.map((each, index) =>
        index === player ? { ...each, home } : each
      ),
    },
  }),
  add: (saved, { event }) => {
    // An event that changes nothing, like a dart after game shot, isn't kept.
    const match = replay(saved.config, saved.events);
    return applyEvent(match, event) === match
      ? saved
      : { ...saved, events: [...saved.events, event] };
  },
};

const reducer = (saved, action) => ACTIONS[action.type](saved, action);

// Lives above the routes, and is saved, so a match survives tabs and reloads.
export const MatchProvider = ({ children }) => {
  const [saved, dispatch] = useReducer(reducer, null, loadMatch);

  useEffect(() => saveMatch(saved), [saved]);

  const actions = useMemo(() => {
    const add = (event) => dispatch({ type: "add", event });
    return {
      start: (config) => dispatch({ type: "start", config }),
      end: () => dispatch({ type: "end" }),
      undo: () => dispatch({ type: "undo" }),
      setHome: (player, home) => dispatch({ type: "setHome", player, home }),
      land: (dart, point) => add({ type: EVENT.dart, dart, point }),
      addTotal: (points, used) => add({ type: EVENT.total, points, used }),
      nextLeg: () => add({ type: EVENT.nextLeg }),
    };
  }, []);

  const value = useMemo(
    () => ({
      config: saved?.config,
      canUndo: Boolean(saved?.events.length),
      match: saved && replay(saved.config, saved.events),
      actions,
    }),
    [saved, actions]
  );

  return <MatchContext.Provider value={value}>{children}</MatchContext.Provider>;
};

export const useMatch = () => useContext(MatchContext);
