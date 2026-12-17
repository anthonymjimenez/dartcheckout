import { createContext, useContext, useMemo, useReducer } from "react";
import { getShots } from "../../domain/recommend";
import { isPlayableScore } from "../../domain/rules";
import { analyseAim } from "../../domain/strays";
import { createTurn, isFinished, turnReducer } from "../../domain/turn";

const INITIAL_SCORE = 68;

const CheckoutContext = createContext(null);

// Lives above the routes, so a trip to Learn doesn't lose your place.
export const CheckoutProvider = ({ children }) => {
  const [turn, dispatch] = useReducer(turnReducer, INITIAL_SCORE, createTurn);

  const actions = useMemo(
    () => ({
      land: (dart, point) => dispatch({ type: "land", dart, point }),
      enterScore: (score, darts) => dispatch({ type: "enterScore", score, darts }),
      setDarts: (darts) => dispatch({ type: "setDarts", darts }),
      undo: () => dispatch({ type: "undo" }),
      restart: () => dispatch({ type: "restart" }),
    }),
    []
  );

  const value = useMemo(() => ({ turn, actions }), [turn, actions]);

  return <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>;
};

export const useTurn = () => useContext(CheckoutContext);

/** Everything the checkout screen shows, derived from the turn. */
export const getAdvice = (turn, pickedAim) => {
  if (isFinished(turn) || !isPlayableScore(turn.score)) return null;

  const { score, darts } = turn;
  const shots = getShots(score, darts);
  const shot = shots.find(({ aims }) => aims.join() === pickedAim) ?? shots[0];

  return {
    shots,
    shot,
    analysis: analyseAim({ score, darts, aims: shot.aims, setup: shot.setup }),
  };
};
