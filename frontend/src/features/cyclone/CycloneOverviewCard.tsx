export function CycloneOverviewCard() {
  return (
    <section
      id="cyclone"
      className="panel panel-cyclone"
      aria-labelledby="cyclone-heading"
    >
      <div className="panel-header">
        <div>
          <p className="panel-eyebrow">Tropical Cyclone Intelligence</p>
          <h2 id="cyclone-heading" className="panel-title">
            Cyclone Classification &amp; 24-Hour RI Risk
          </h2>
        </div>
        <span className="badge badge-caution">Experimental ML</span>
      </div>

      <p className="panel-description">
        Satellite-based cyclone analysis (ResNet-50), 24-hour Rapid
        Intensification (RI) risk estimation (XGBoost), Grad-CAM visual
        evidence, SHAP feature attributions, and calibrated uncertainty bounds.
      </p>

      <div className="empty-state" role="region" aria-label="Cyclone service status">
        <p className="empty-state-title">
          Cyclone ML inference service is not connected yet
        </p>
        <p className="empty-state-body">
          Satellite pipelines, FastAPI inference, and XAI visualizations will be
          connected in Phases 06–08. No model scores or track warnings are
          generated here.
        </p>
      </div>

      <dl className="capability-list">
        <div className="capability-item">
          <dt>Explainability</dt>
          <dd>Grad-CAM &amp; SHAP Reason Objects (Pending)</dd>
        </div>
        <div className="capability-item">
          <dt>Uncertainty</dt>
          <dd>Calibrated Confidence Intervals (Pending)</dd>
        </div>
      </dl>

      <p className="safety-disclaimer" role="note">
        Experimental ML Research Output — Not an Official IMD Warning
      </p>
    </section>
  );
}
