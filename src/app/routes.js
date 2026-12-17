import { Navigate } from "react-router-dom";
import AboutPage from "../features/about/AboutPage";
import CheckoutPage from "../features/checkout/CheckoutPage";
import LearnPage from "../features/learn/LearnPage";

// Each entry becomes a route. Those with a `tab` label are also in the nav.
export const ROUTES = [
  { path: "/", tab: "Checkout", element: <CheckoutPage /> },
  { path: "/learn", match: "/learn/:score?", tab: "Learn", element: <LearnPage /> },
  { path: "/about", element: <AboutPage /> },
  { path: "/random", element: <Navigate to="/learn" replace /> }, // Old URL
  { path: "*", element: <Navigate to="/" replace /> },
];
