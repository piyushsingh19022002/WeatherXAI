import { useState } from "react";

export function AnimatedCycloneLogo() {
  return (
    <svg
      className="cyclone-logo-svg"
      viewBox="0 0 40 40"
      width="32"
      height="32"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="18" fill="rgba(225, 29, 72, 0.14)" />
      <g className="cyclone-spin-slow">
        <path
          d="M20 6c6.5 0 11.5 4.2 12.8 10.2-2.8-3-6.6-4.2-10.3-3.5 3.8 1.5 6.5 5 6.5 9.3 0 6.2-5 11.2-11.2 11.2-4.6 0-8.6-2.7-10.3-6.7 2.5 2.1 5.8 3 9 2.3-3.5-1.6-5.8-5.1-5.8-9.1 0-5.6 4.1-10.4 9.3-13.7z"
          fill="#ef4444"
        />
        <circle cx="20" cy="20" r="3.4" fill="#070a12" />
      </g>
    </svg>
  );
}

export function AnimatedCycloneHeroMap() {
  const [layer, setLayer] = useState<"satellite" | "radar">("satellite");

  return (
    <div className="hero-visual-layer">
      <div className="hero-layer-toggle" role="group" aria-label="Illustrative visual layer">
        <button
          type="button"
          className={`layer-pill${layer === "satellite" ? " is-active" : ""}`}
          onClick={() => setLayer("satellite")}
          aria-pressed={layer === "satellite"}
        >
          Satellite (Preview)
        </button>
        <button
          type="button"
          className={`layer-pill${layer === "radar" ? " is-active" : ""}`}
          onClick={() => setLayer("radar")}
          aria-pressed={layer === "radar"}
        >
          Radar (Preview)
        </button>
      </div>

      <svg
        className={`hero-cyclone-svg${layer === "radar" ? " is-radar-mode" : ""}`}
        viewBox="0 0 700 420"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="oceanGlow" cx="62%" cy="48%" r="55%">
            <stop offset="0%" stopColor="rgba(56, 189, 248, 0.18)" />
            <stop offset="55%" stopColor="rgba(15, 23, 42, 0.35)" />
            <stop offset="100%" stopColor="rgba(6, 9, 17, 0.95)" />
          </radialGradient>
          <radialGradient id="vortexCloud" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(241, 245, 249, 0.72)" />
            <stop offset="35%" stopColor="rgba(203, 213, 225, 0.38)" />
            <stop offset="70%" stopColor="rgba(148, 163, 184, 0.14)" />
            <stop offset="100%" stopColor="rgba(15, 23, 42, 0)" />
          </radialGradient>
          <linearGradient id="coneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(239, 68, 68, 0.42)" />
            <stop offset="100%" stopColor="rgba(239, 68, 68, 0.06)" />
          </linearGradient>
        </defs>

        <rect width="700" height="420" fill="url(#oceanGlow)" />

        {/* Subtle stylized coastline outline (Bay of Bengal / Odisha-AP) */}
        <path
          d="M 110 20 L 210 55 L 285 95 L 330 155 L 295 225 L 270 305 L 245 390"
          fill="none"
          stroke="rgba(250, 204, 21, 0.25)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Animated Cyclone Cloud Spiral */}
        <g transform="translate(455, 200)">
          <circle r="165" fill="url(#vortexCloud)" />
          <g className="cyclone-spin-slow">
            <path
              d="M0,-125 C68,-125 120,-75 130,-10 C98,-46 58,-60 18,-50 C62,-26 88,16 82,66 C74,118 28,150 -28,144 C-78,138 -116,102 -128,54 C-92,80 -54,88 -18,74 C-58,52 -82,12 -76,-36 C-70,-86 -36,-116 0,-125 Z"
              fill="rgba(241, 245, 249, 0.22)"
            />
            <path
              d="M0,-85 C46,-85 84,-50 90,-6 C66,-30 38,-40 12,-32 C42,-16 58,14 54,48 C48,84 18,104 -18,100 C-52,96 -80,70 -88,36 C-62,54 -36,60 -12,50 C-38,34 -54,8 -50,-24 C-46,-58 -24,-78 0,-85 Z"
              fill="rgba(226, 232, 240, 0.28)"
            />
          </g>
          <g className="cyclone-spin-reverse">
            <circle
              r="54"
              fill="none"
              stroke={
                layer === "radar"
                  ? "rgba(239, 68, 68, 0.55)"
                  : "rgba(248, 250, 252, 0.35)"
              }
              strokeWidth="2"
              strokeDasharray="14 10"
            />
          </g>

          {/* Pulsing Eye */}
          <circle className="pulse-ring" r="22" fill="rgba(239, 68, 68, 0.35)" />
          <circle r="10" fill="#ef4444" />
          <circle r="3.5" fill="#060911" />
        </g>

        {/* Cone of Uncertainty & Animated Forecast Track */}
        <path
          d="M 455 200 C 510 218, 560 255, 650 355 L 680 315 C 585 225, 525 190, 455 200 Z"
          fill="url(#coneGrad)"
        />
        <path
          className="track-dash-anim"
          d="M 455 200 Q 535 235 660 335"
          fill="none"
          stroke="#ef4444"
          strokeWidth="2.5"
          strokeDasharray="7 6"
        />
        <circle cx="515" cy="227" r="4.5" fill="#060911" stroke="#ef4444" strokeWidth="2" />
        <circle cx="575" cy="266" r="4.5" fill="#060911" stroke="#ef4444" strokeWidth="2" />
        <circle cx="635" cy="314" r="4.5" fill="#060911" stroke="#ef4444" strokeWidth="2" />
      </svg>
    </div>
  );
}

export function AnimatedTrackMiniMap() {
  return (
    <div className="mini-map-box" aria-hidden="true">
      <svg viewBox="0 0 240 130" className="mini-map-svg">
        <rect width="240" height="130" rx="8" fill="#090e1a" />
        <path
          d="M 35 15 L 70 42 L 85 78 L 62 118"
          fill="none"
          stroke="rgba(148, 163, 184, 0.25)"
          strokeWidth="1.5"
        />
        <path
          d="M 165 98 L 105 38 L 122 28 L 185 82 Z"
          fill="rgba(239, 68, 68, 0.2)"
        />
        <path
          className="track-dash-anim"
          d="M 172 90 Q 140 62 114 34"
          fill="none"
          stroke="#ef4444"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <circle cx="172" cy="90" r="4.5" fill="#ef4444" />
        <circle cx="143" cy="62" r="3.5" fill="#090e1a" stroke="#ef4444" strokeWidth="2" />
        <circle className="pulse-ring" cx="114" cy="34" r="9" fill="rgba(239, 68, 68, 0.35)" />
        <circle cx="114" cy="34" r="4.5" fill="#ef4444" />
      </svg>
    </div>
  );
}

export function AnimatedRadarPreview() {
  return (
    <div className="radar-box" aria-hidden="true">
      <div className="radar-rings">
        <span className="radar-ring r1" />
        <span className="radar-ring r2" />
        <span className="radar-ring r3" />
        <span className="radar-sweep" />
        <span className="radar-core" />
      </div>
      <span className="radar-caption">
        Illustrative Preview — No Live Radar or Grad-CAM
      </span>
    </div>
  );
}
