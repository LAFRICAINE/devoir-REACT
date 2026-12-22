import { Link, NavLink } from "react-router-dom";

function Navbar({ nombreFavoris }) {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          CINÉ+
        </Link>
        <div className="navbar-nav ms-auto gap-2 align-items-center">
          <NavLink className="nav-link" to="/">
            Accueil
          </NavLink>
          <NavLink className="nav-link" to="/films">
            Films
          </NavLink>
          <NavLink className="nav-link" to="/ajouter">
            Ajouter
          </NavLink>
          <NavLink className="nav-link" to="/favoris">
            Favoris{" "}
            <span className="badge bg-warning text-dark">{nombreFavoris}</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;