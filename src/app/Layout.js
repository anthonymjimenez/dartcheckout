import { useLayoutEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ROUTES } from "./routes";
import "./Layout.css";

const TABS = ROUTES.filter(({ tab }) => tab);

const Layout = ({ children }) => {
  const section = useLocation().pathname.split("/")[1];

  useLayoutEffect(() => {
    document.documentElement.scrollTop = 0;
  }, [section]);

  return (
    <div className="layout">
      <header className="masthead">
        <div className="masthead__identity">
          <Link to="/" className="masthead__brand">
            Dart Counter
          </Link>
          <p className="masthead__tagline">Checkouts with room to miss</p>
        </div>
        <nav className="tabs" aria-label="Main">
          {TABS.map(({ path, tab }) => (
            <NavLink key={path} to={path} end={path === "/"}>
              {tab}
            </NavLink>
          ))}
        </nav>
      </header>
      {/* A slice of the score ring, flattened into a line. */}
      <div className="ring-rule" aria-hidden="true" />
      <main className="layout__main">{children}</main>
      <footer className="colophon">
        Based on Rick Smith’s practical checkout system. <Link to="/about">About</Link>
      </footer>
    </div>
  );
};

export default Layout;
