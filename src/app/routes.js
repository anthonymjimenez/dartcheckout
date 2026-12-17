import { Navigate } from "react-router-dom";
import AboutPage from "../features/about/AboutPage";
import CheckoutPage from "../features/checkout/CheckoutPage";
import LearnPage from "../features/learn/LearnPage";
import MatchPage from "../features/match/MatchPage";

// Each entry becomes a route. Those with a `tab` label are also in
// the nav, in this order: checkout is the heart of it, then quiz, then match.
export const ROUTES = [
  { path: "/", tab: "Checkout", element: <CheckoutPage /> },
  { path: "/learn", match: "/learn/:score?", tab: "Quiz", element: <LearnPage /> },
  { path: "/match", tab: "Match", element: <MatchPage /> },
  { path: "/about", element: <AboutPage /> },
  { path: "/random", element: <Navigate to="/learn" replace /> }, // Old URL
  { path: "*", element: <Navigate to="/" replace /> },
];
