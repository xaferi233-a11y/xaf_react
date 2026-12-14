
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        <span className="brand-symbol">A</span>
        <span>AETHER<span className="brand-dot">.</span></span>
      </NavLink>

      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      <NavLink to="/contact" className="nav-cta">
        Let's Talk <span>↗</span>
      </NavLink>
    </header>
  );
}

export default Navbar;
