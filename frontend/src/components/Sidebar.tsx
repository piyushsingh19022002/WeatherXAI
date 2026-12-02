import type { NavSectionId } from "../types/navigation";

interface SidebarProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
}

const SIDEBAR_ITEMS: readonly { id: NavSectionId; label: string; badge?: string }[] = [
  { id: "home", label: "Overview" },
  { id: "weather", label: "Weather Map" },
  { id: "cyclone", label: "Cyclone XAI", badge: "ML" },
  { id: "assistant", label: "AI Assistant" },
  { id: "about", label: "Governance" },
];

export function Sidebar({ activeSection, onSelectSection }: SidebarProps) {
  return (
    <aside className="side-rail" aria-label="Workspace navigation">
      <ul className="side-nav-list">
        {SIDEBAR_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                className={`side-nav-btn${isActive ? " is-active" : ""}`}
                onClick={() => onSelectSection(item.id)}
              >
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="side-badge">{item.badge}</span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="side-promo-card">
        <div className="side-promo-glow" aria-hidden="true" />
        <p className="side-promo-title">
          Stay Informed.
          <br />
          Stay Safe.
        </p>
        <p className="side-promo-sub">
          Grounded forecasts &amp; explainable cyclone research.
        </p>
      </div>
    </aside>
  );
}
