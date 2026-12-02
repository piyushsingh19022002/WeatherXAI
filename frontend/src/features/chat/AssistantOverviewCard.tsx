export function AssistantOverviewCard() {
  return (
    <section
      id="assistant"
      className="panel panel-assistant"
      aria-labelledby="assistant-heading"
    >
      <div className="panel-header">
        <div>
          <p className="panel-eyebrow">Conversational &amp; Multilingual AI</p>
          <h2 id="assistant-heading" className="panel-title">
            Grounded Weather &amp; Cyclone Assistant
          </h2>
        </div>
        <span className="badge badge-neutral">Placeholder</span>
      </div>

      <p className="panel-description">
        Natural-language and voice queries orchestrated through typed backend
        tool calls, preserving data provenance and regional language support via
        Bhashini (subject to availability).
      </p>

      <div className="empty-state" role="region" aria-label="Assistant service status">
        <p className="empty-state-title">
          Conversational AI and voice services are not connected yet
        </p>
        <p className="empty-state-body">
          LLM tool orchestration and Bhashini ASR/NMT/TTS integration are
          scheduled for Phases 05 and 09.
        </p>
      </div>
    </section>
  );
}
