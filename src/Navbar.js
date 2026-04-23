import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-link">
        Home
      </NavLink>
      <NavLink to="/projects" className="nav-link">
        Projects
      </NavLink>
    </nav>
  );
}

export default Navbar;