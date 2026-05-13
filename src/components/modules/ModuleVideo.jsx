export default function ModuleVideo({ video, accent = "var(--coral)" }) {
  if (!video) return null;

  return (
    <section className="card" aria-labelledby="module-video-heading" style={{ overflow: "hidden" }}>
      <div style={{ padding: 16, borderBottom: "1px solid var(--hairline)" }}>
        <div className="t-micro" style={{ color: accent, marginBottom: 6 }}>
          Short module video · {video.duration}
        </div>
        <h2 id="module-video-heading" className="t-h3" style={{ margin: 0 }}>
          {video.title}
        </h2>
        <p className="t-small" style={{ color: "var(--ink-2)", margin: "8px 0 0" }}>
          {video.summary}
        </p>
      </div>

      <video
        controls
        preload="metadata"
        poster={video.poster}
        style={{ display: "block", width: "100%", aspectRatio: "16 / 9", background: "var(--ink)" }}
      >
        <source src={video.src} type="video/mp4" />
        <track kind="captions" src={video.captions} srcLang="en" label="English captions" default />
        Your browser does not support the video tag. Use the transcript below instead.
      </video>

      <details style={{ borderTop: "1px solid var(--hairline)" }}>
        <summary
          className="t-small"
          style={{ cursor: "pointer", padding: "12px 16px", fontWeight: 700, color: "var(--ink)" }}
        >
          Read video transcript
        </summary>
        <ol style={{ margin: 0, padding: "0 16px 16px 34px", color: "var(--ink-2)" }}>
          {video.transcript.map((line) => (
            <li key={line} className="t-small" style={{ marginBottom: 6 }}>
              {line}
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}
