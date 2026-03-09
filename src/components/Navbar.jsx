import { NAV_LINKS } from "../data/constants";

export default function Navbar({ activeNav, setActiveNav }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <a className="logo" href="#">
          <div className="logo-icon">R</div>
          ReqAI
        </a>
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input placeholder="Search projects..." />
        </div>
      </div>

      <div className="nav-right">
        {NAV_LINKS.map((link) => (
          <button
            key={link}
            className={`nav-link${activeNav === link ? " active" : ""}`}
            onClick={() => setActiveNav(link)}
          >
            {link}
          </button>
        ))}
        <div className="nav-icons">
          <button className="icon-btn">🔔</button>
          <div className="avatar">U</div>
        </div>
      </div>
    </nav>
  );
}
