import { TEMPLATES } from "../data/constants";

export default function TemplateGallery() {
  return (
    <div>
      <div className="gallery-header">
        <div className="gallery-title">Template Gallery</div>
        <button className="view-library">View Library →</button>
      </div>

      <div className="template-grid">
        {TEMPLATES.map((template) => (
          <div className="template-card" key={template.name}>
            <div className="template-icon">{template.icon}</div>
            <div className="template-name">{template.name}</div>
            <div className="template-desc">{template.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
