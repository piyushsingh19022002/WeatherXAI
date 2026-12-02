export function WeatherOverviewCard() {
  return (
    <section
      id="weather"
      className="panel panel-weather"
      aria-labelledby="weather-heading"
    >
      <div className="panel-header">
        <div>
          <p className="panel-eyebrow">General Weather Intelligence</p>
          <h2 id="weather-heading" className="panel-title">
            Current Weather &amp; Short-Term Forecasts
          </h2>
        </div>
        <span className="badge badge-neutral">Not Connected</span>
      </div>

      <p className="panel-description">
        Location-based conditions, hourly trends, and 7-day forecasts grounded
        in Open-Meteo data with source and timestamp provenance.
      </p>

      <div className="empty-state" role="region" aria-label="Weather service status">
        <p className="empty-state-title">Live weather data is not connected yet</p>
        <p className="empty-state-body">
          Open-Meteo backend integration and interactive mapping will be enabled
          in Phases 02 and 03. No simulated or placeholder measurements are
          displayed.
        </p>
      </div>

      <dl className="capability-list">
        <div className="capability-item">
          <dt>Data Source</dt>
          <dd>Open-Meteo Forecast &amp; Geocoding (Pending)</dd>
        </div>
        <div className="capability-item">
          <dt>Geospatial Map</dt>
          <dd>Leaflet Interactive View (Pending)</dd>
        </div>
      </dl>
    </section>
  );
}
