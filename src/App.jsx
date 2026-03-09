import { useState } from "react";
import "./styles/main.css";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import UploadArea from "./components/UploadArea";
import RecentDrafts from "./components/RecentDrafts";
import TemplateGallery from "./components/TemplateGallery";
import LivePreview from "./components/LivePreview";

export default function App() {
  const [activeNav, setActiveNav] = useState("Templates");
  const [activeCategory, setActiveCategory] = useState("All Templates");

  return (
    <div className="app">
      <Navbar activeNav={activeNav} setActiveNav={setActiveNav} />

      <div className="body-wrap">
        <Sidebar
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        <main className="main">
          <div>
            <h1 className="page-title">Requirements Input</h1>
            <p className="page-subtitle">
              Upload documentation or type manually to generate AI-driven use cases.
            </p>
          </div>

          <UploadArea />
          <RecentDrafts />
          <TemplateGallery />
        </main>

        <LivePreview />
      </div>
    </div>
  );
}
