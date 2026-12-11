import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { byPrefixAndName } from "@fortawesome/fontawesome-svg-core";
import { Link, useLocation } from "react-router";

export const Navbar = () => {
  const location = useLocation();
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link className="brand-link" to="/">
          <FontAwesomeIcon icon={byPrefixAndName.far["music"]} />
          Music Player
          <FontAwesomeIcon icon={byPrefixAndName.far["music"]} />
        </Link>
      </div>
      <div className="navbar-links">
        <Link
          className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
          to="/"
        >
          All Songs
        </Link>
        <Link
          className={`nav-link ${location.pathname === "/playlists" ? "active" : ""}`}
          to="/playlists"
        >
          Playlists
        </Link>
      </div>
    </nav>
  );
};
