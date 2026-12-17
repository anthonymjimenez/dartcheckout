import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CheckoutProvider } from "../features/checkout/CheckoutProvider";
import { MatchProvider } from "../features/match/MatchProvider";
import Layout from "./Layout";
import { ROUTES } from "./routes";

const App = () => (
  <BrowserRouter>
    <CheckoutProvider>
      <MatchProvider>
        <Layout>
          <Routes>
            {ROUTES.map(({ path, match = path, element }) => (
              <Route key={path} path={match} element={element} />
            ))}
          </Routes>
        </Layout>
      </MatchProvider>
    </CheckoutProvider>
  </BrowserRouter>
);

export default App;
