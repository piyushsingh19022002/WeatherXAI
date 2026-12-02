import { useState } from "react";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { HomePage } from "./pages/HomePage";
import type { NavSectionId } from "./types/navigation";

export function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>("home");

  return (
    <div className="app-shell">
      <a className="skip-link" href="#top">
        Skip to main content
      </a>
      <Header
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />
      <div className="workspace-frame">
        <Sidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
        />
        <HomePage
          activeSection={activeSection}
          onSelectSection={setActiveSection}
        />
      </div>
      <footer className="site-footer">
        <div className="footer-inner">
          <span>WeatherXAI — Frontend Foundation (Pre-Alpha)</span>
          <span>
            Experimental ML Research Output — Not an Official IMD Warning
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
