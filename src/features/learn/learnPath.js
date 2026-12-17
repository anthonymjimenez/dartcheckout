import { DARTS_PER_TURN } from "../../domain/rules";

export const learnPath = (score, darts = DARTS_PER_TURN) =>
  `/learn/${score}${darts === DARTS_PER_TURN ? "" : `?darts=${darts}`}`;
