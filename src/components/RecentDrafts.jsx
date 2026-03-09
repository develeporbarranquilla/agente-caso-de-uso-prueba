import { RECENT_DRAFTS } from "../data/constants";

export default function RecentDrafts() {
  return (
    <div className="section-card">
      <div className="section-header">🕐 Recent Drafts</div>

      {RECENT_DRAFTS.map((draft) => (
        <div className="draft-item" key={draft.name}>
          <div className={`draft-icon ${draft.icon}`}>
            {draft.icon === "pdf" ? "📕" : "📘"}
          </div>
          <div className="draft-info">
            <div className="draft-name">{draft.name}</div>
            <div className="draft-sub">{draft.sub}</div>
          </div>
          <button className="resume-btn">Resume</button>
        </div>
      ))}
    </div>
  );
}
