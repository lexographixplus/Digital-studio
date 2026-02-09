import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-badge">LX</span>
        LexoGraphix Studio
      </Link>
      <nav className="nav-links">
        <NavLink to="/market">Marketplace</NavLink>
        <NavLink to="/studio">Creator Studio</NavLink>
        <NavLink to="/library">My Library</NavLink>
        <NavLink to="/admin/review">Admin Review</NavLink>
      </nav>
      <div className="nav-actions">
        <Link className="btn btn-ghost" to="/auth">Sign In</Link>
        <Link className="btn btn-primary" to="/studio">Launch Studio</Link>
      </div>
    </header>
  );
}

export default Navbar;
