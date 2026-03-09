export default function UploadArea() {
  return (
    <div className="upload-card">
      <div className="upload-file-icon">📄</div>
      <div className="upload-title">Input your requirements</div>
      <div className="upload-sub">
        Select how you want to provide your business specifications today.
      </div>
      <div className="upload-btns">
        <button className="btn-primary">📎 Upload Files</button>
        <button className="btn-secondary">✏️ Write Text</button>
      </div>
      <div className="upload-hint">Supports PDF, DOCX, TXT or Markdown</div>
    </div>
  );
}
