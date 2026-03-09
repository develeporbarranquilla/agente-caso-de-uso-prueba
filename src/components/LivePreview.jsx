function Skeleton({ w = "100%", h = 10 }) {
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: 4,
        background: "#e5e8ee",
        marginBottom: 4,
      }}
    />
  );
}

function Spinner() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        padding: "20px 0",
      }}
    >
      <div className="spinner" />
      <span style={{ fontSize: 13, color: "#a0a8b8", fontStyle: "italic" }}>
        Generating user stories...
      </span>
    </div>
  );
}

export default function LivePreview() {
  return (
    <aside className="right-panel">
      <div className="preview-header">
        <div className="preview-title">👁 Live Preview</div>
        <div className="preview-dot-wrap">
          <div className="preview-dot" />
          <span className="preview-processing">AI PROCESSING</span>
        </div>
      </div>

      <div className="uc-card">
        <div className="uc-title-bar">UC-001: User Authentication</div>

        <div className="uc-section">
          <div className="uc-section-label">
            <span className="uc-icon">👤</span> Actor
          </div>
          <Skeleton w="70%" h={9} />
        </div>

        <div className="uc-section">
          <div className="uc-section-label">
            <span className="uc-icon">⚡</span> Main Flow
          </div>
          <Skeleton w="90%" h={8} />
          <Skeleton w="75%" h={8} />
          <Skeleton w="80%" h={8} />
        </div>
      </div>

      <Spinner />

      <div className="preview-spacer" />
      <div className="polison-logo">POLISON</div>
      <button className="expand-btn">EXPAND PREVIEW ↗</button>
    </aside>
  );
}
