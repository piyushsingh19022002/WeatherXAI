import {
  AnimatedCycloneHeroMap,
  AnimatedRadarPreview,
  AnimatedTrackMiniMap,
} from "../components/CycloneVisuals";
import { AssistantOverviewCard } from "../features/chat/AssistantOverviewCard";
import { CycloneOverviewCard } from "../features/cyclone/CycloneOverviewCard";
import { WeatherOverviewCard } from "../features/weather/WeatherOverviewCard";
import type { NavSectionId } from "../types/navigation";

interface HomePageProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
}

const FORECAST_SLOTS = [
  { day: "Day 1", icon: "☁", label: "Pending" },
  { day: "Day 2", icon: "🌧", label: "Pending" },
  { day: "Day 3", icon: "⛅", label: "Pending" },
  { day: "Day 4", icon: "☀", label: "Pending" },
  { day: "Day 5", icon: "🌧", label: "Pending" },
  { day: "Day 6", icon: "☁", label: "Pending" },
  { day: "Day 7", icon: "☀", label: "Pending" },
] as const;

export function HomePage({ activeSection, onSelectSection }: HomePageProps) {
  if (activeSection === "weather") {
    return (
      <main id="top" className="workspace-main">
        <div className="subpage-stack">
          <WeatherOverviewCard />
        </div>
      </main>
    );
  }

  if (activeSection === "cyclone") {
    return (
      <main id="top" className="workspace-main">
        <div className="subpage-stack">
          <CycloneOverviewCard />
        </div>
      </main>
    );
  }

  if (activeSection === "assistant") {
    return (
      <main id="top" className="workspace-main">
        <div className="subpage-stack">
          <AssistantOverviewCard />
        </div>
      </main>
    );
  }

  if (activeSection === "about") {
    return (
      <main id="top" className="workspace-main">
        <div className="subpage-stack">
          <section className="bento-card about-card" aria-labelledby="about-heading">
            <p className="panel-eyebrow">About &amp; Scientific Governance</p>
            <h1 id="about-heading" className="panel-title">
              WeatherXAI — Provenance-First Architecture
            </h1>
            <p className="panel-description">
              WeatherXAI combines grounded Open-Meteo weather intelligence with
              experimental North Indian Ocean tropical cyclone classification
              (ResNet-50) and 24-hour Rapid Intensification risk modeling
              (XGBoost + Grad-CAM + SHAP).
            </p>
            <p className="safety-disclaimer" role="note">
              Experimental ML Research Output — Not an Official IMD Warning
            </p>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main id="top" className="workspace-main">
      <div className="bento-grid">
        {/* Main Hero Cyclone Card */}
        <section
          className="bento-card hero-bento"
          aria-labelledby="hero-heading"
        >
          <AnimatedCycloneHeroMap />

          <div className="hero-content">
            <span className="hero-alert-pill">
              Experimental ML Research · Disconnected
            </span>

            <h1 id="hero-heading" className="hero-title">
              WeatherXAI
              <span className="hero-title-accent"> Cyclone</span>
            </h1>

            <p className="hero-subtitle">
              Live weather and cyclone ML backends are not connected yet. No
              simulated readings or active storm warnings are displayed.
            </p>

            <div className="hero-metrics" aria-label="Cyclone telemetry placeholders">
              <div className="metric-item">
                <span className="metric-label">Wind Speed</span>
                <strong className="metric-value">-- km/h</strong>
              </div>
              <div className="metric-item">
                <span className="metric-label">Pressure</span>
                <strong className="metric-value">-- hPa</strong>
              </div>
              <div className="metric-item">
                <span className="metric-label">Category</span>
                <strong className="metric-value metric-accent">Pending ML</strong>
              </div>
            </div>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-crimson"
                onClick={() => onSelectSection("cyclone")}
              >
                Explore Cyclone XAI
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => onSelectSection("assistant")}
              >
                Open AI Assistant
              </button>
            </div>
          </div>
        </section>

        {/* Right Top: Forecast Path */}
        <section className="bento-card" aria-labelledby="path-heading">
          <div className="card-head">
            <h2 id="path-heading" className="card-title">
              Forecast Path (Preview)
            </h2>
            <span className="badge badge-neutral">Pending</span>
          </div>

          <div className="path-layout">
            <AnimatedTrackMiniMap />
            <ul className="path-legend">
              <li>
                <span className="dot-red" aria-hidden="true" />
                Current Position (--)
              </li>
              <li>
                <span className="dot-outline" aria-hidden="true" />
                Forecast Track (--)
              </li>
              <li>
                <span className="dot-cone" aria-hidden="true" />
                Cone of Uncertainty
              </li>
            </ul>
          </div>

          <div className="landfall-box">
            <span className="landfall-label">Expected Landfall</span>
            <strong className="landfall-value">Awaiting Track Feed</strong>
          </div>
        </section>

        {/* Right Middle: Safety Tips */}
        <section className="bento-card" aria-labelledby="safety-heading">
          <div className="card-head">
            <h2 id="safety-heading" className="card-title">
              Safety Guidance
            </h2>
            <span className="badge badge-caution">IMD First</span>
          </div>

          <ul className="tips-list">
            <li>Stay indoors during active cyclone warnings.</li>
            <li>Avoid travelling in coastal or flooded areas.</li>
            <li>Keep away from damaged electricity poles.</li>
            <li>Follow official IMD &amp; NDMA advisories.</li>
          </ul>
        </section>

        {/* Bottom Left: 7-Day Forecast Strip */}
        <section
          className="bento-card forecast-bento"
          aria-labelledby="forecast-heading"
        >
          <div className="card-head">
            <h2 id="forecast-heading" className="card-title">
              7-Day Forecast (Open-Meteo)
            </h2>
            <button
              type="button"
              className="text-link-btn"
              onClick={() => onSelectSection("weather")}
            >
              View Weather →
            </button>
          </div>

          <div className="forecast-strip">
            {FORECAST_SLOTS.map((slot, index) => (
              <div
                key={slot.day}
                className={`forecast-day${index === 1 ? " is-highlighted" : ""}`}
              >
                <span className="forecast-day-name">{slot.day}</span>
                <span className="forecast-icon float-subtle" aria-hidden="true">
                  {slot.icon}
                </span>
                <span className="forecast-temp">--° / --°</span>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Center: Radar & Grad-CAM Preview */}
        <section className="bento-card" aria-labelledby="radar-heading">
          <div className="card-head">
            <h2 id="radar-heading" className="card-title">
              Radar &amp; Grad-CAM Preview
            </h2>
            <span className="badge badge-neutral">Offline</span>
          </div>
          <AnimatedRadarPreview />
        </section>

        {/* Bottom Right: Alerts & Disclaimers */}
        <section className="bento-card" aria-labelledby="alerts-heading">
          <div className="card-head">
            <h2 id="alerts-heading" className="card-title">
              Alerts &amp; Notices
            </h2>
            <span className="badge badge-caution">Research</span>
          </div>

          <div className="alert-stack">
            <div className="alert-item alert-item-red">
              <strong>Live weather data is not connected yet</strong>
              <span>Open-Meteo &amp; ML services pending Phases 02–08.</span>
            </div>
            <div className="alert-item alert-item-amber">
              <strong>
                Experimental ML Research Output — Not an Official IMD Warning
              </strong>
              <span>Always verify alerts with official authorities.</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
