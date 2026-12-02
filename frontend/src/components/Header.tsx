import { NAV_ITEMS, type NavSectionId } from "../types/navigation";
import { AnimatedCycloneLogo } from "./CycloneVisuals";

interface HeaderProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
}

export function Header({ activeSection, onSelectSection }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          href="#home"
          className="brand"
          aria-label="WeatherXAI home"
          onClick={(e) => {
            e.preventDefault();
            onSelectSection("home");
          }}
        >
          <AnimatedCycloneLogo />
          <span className="brand-name">WeatherXAI</span>
        </a>

        <nav className="primary-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link${isActive ? " is-active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectSection(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <div className="search-placeholder" aria-label="Location search placeholder">
            <span className="search-icon" aria-hidden="true">
              ⌕
            </span>
            <input
              type="search"
              className="search-input"
              placeholder="Search location (Phase 03)..."
              aria-label="Search location (not connected yet)"
              disabled
            />
          </div>

          <div className="status-pill" role="status" aria-live="polite">
            <span className="status-dot" aria-hidden="true" />
            <span>Services Disconnected</span>
          </div>
        </div>
      </div>
    </header>
  );
}
