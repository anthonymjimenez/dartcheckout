import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CheckoutProvider } from "../features/checkout/CheckoutProvider";
import Layout from "./Layout";
import { ROUTES } from "./routes";

const App = () => (
  <BrowserRouter>
    <CheckoutProvider>
      <Layout>
        <Routes>
          {ROUTES.map(({ path, match = path, element }) => (
            <Route key={path} path={match} element={element} />
          ))}
        </Routes>
      </Layout>
    </CheckoutProvider>
  </BrowserRouter>
);

export default App;
