import { SIDEBAR_CATEGORIES } from "../data/constants";

export default function Sidebar({ activeCategory, setActiveCategory }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-label">BIBLIOTECA DE AGENTES</div>

      {SIDEBAR_CATEGORIES.map((cat) => (
        <button
          key={cat.label}
          className={`cat-item${activeCategory === cat.label ? " active" : ""}`}
          onClick={() => setActiveCategory(cat.label)}
        >
          <span className="cat-icon">{cat.icon}</span>
          {cat.label}
        </button>
      ))}

      <div className="sidebar-spacer" />

      <div className="credits-box">
        <div className="credits-title">✦ AI </div>
        <div className="credits-text">.</div>
        <div className="credits-bar-bg">
          <div className="credits-bar-fill" />
        </div>
      </div>
    </aside>
  );
}
