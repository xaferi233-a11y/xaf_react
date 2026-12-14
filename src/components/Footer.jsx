
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-symbol">A</span>
            AETHER<span className="brand-dot">.</span>
          </Link>

          <p>
            Creating meaningful digital experiences
            through creativity and technology.
          </p>
        </div>

        <div className="footer-links">
          <span>EXPLORE</span>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-links">
          <span>CONNECT</span>
          <a href="mailto:hello@aether.studio">Email ↗</a>
          <a href="/contact">Start a project ↗</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 AETHER STUDIO. ALL RIGHTS RESERVED.</span>
        <span>DESIGNED WITH INTENTION. ✳</span>
      </div>
    </footer>
  );
}

export default Footer;
