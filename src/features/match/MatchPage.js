import MatchPlay from "./MatchPlay";
import MatchSetup from "./MatchSetup";
import { useMatch } from "./MatchProvider";
import "../checkout/CheckoutPage.css";
import "../checkout/OutcomeLegend.css";
import "./MatchPage.css";

const MatchPage = () => {
  const { config, match, canUndo, actions } = useMatch();

  return match ? (
    <MatchPlay config={config} match={match} canUndo={canUndo} actions={actions} />
  ) : (
    <MatchSetup onStart={actions.start} />
  );
};

export default MatchPage;
