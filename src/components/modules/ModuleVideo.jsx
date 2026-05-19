function YouTubeEmbed({ video }) {
  const embedSrc = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0&modestbranding=1`;

  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", background: "var(--ink)" }}>
      <iframe
        src={embedSrc}
        title={video.title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
      />
    </div>
  );
}

function LocalVideo({ video }) {
  return (
    <video
      controls
      preload="metadata"
      poster={video.poster}
      style={{ display: "block", width: "100%", aspectRatio: "16 / 9", background: "var(--ink)" }}
    >
      <source src={video.src} type="video/mp4" />
      {video.captions ? <track kind="captions" src={video.captions} srcLang="en" label="English captions" default /> : null}
      Your browser does not support the video tag. Use the transcript below instead.
    </video>
  );
}

function VideoCard({ video, accent, headingId, videoNumber, totalVideos }) {
  const isYouTube = video.type === "youtube" && video.youtubeId;
  const detailsLabel = isYouTube ? "Read video focus points" : "Read video transcript";
  const label = totalVideos > 1 ? `Short module video ${videoNumber} of ${totalVideos} · ${video.duration}` : `Short module video · ${video.duration}`;

  return (
    <section className="card" aria-labelledby={headingId} style={{ overflow: "hidden" }}>
      <div style={{ padding: 16, borderBottom: "1px solid var(--hairline)" }}>
        <div className="t-micro" style={{ color: accent, marginBottom: 6 }}>
          {label}
        </div>
        <h2 id={headingId} className="t-h3" style={{ margin: 0 }}>
          {video.title}
        </h2>
        <p className="t-small" style={{ color: "var(--ink-2)", margin: "8px 0 0" }}>
          {video.summary}
        </p>
        {video.sourceLabel ? (
          <p className="t-micro" style={{ color: "var(--ink-3)", margin: "10px 0 0" }}>
            Source: {video.sourceLabel}
          </p>
        ) : null}
      </div>

      {isYouTube ? <YouTubeEmbed video={video} /> : <LocalVideo video={video} />}

      <div
        style={{
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
          borderTop: "1px solid var(--hairline)",
          background: "var(--bg-warm)",
        }}
      >
        <p className="t-small" style={{ color: "var(--ink-2)", margin: 0 }}>
          {isYouTube ? "Embedded from YouTube so the project does not host a copied video file." : "Hosted locally by the Cyber Safety Hub project."}
        </p>
        {video.externalUrl ? (
          <a
            href={video.externalUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-sm btn-ghost"
            style={{ textDecoration: "none" }}
          >
            Open on YouTube ↗
          </a>
        ) : null}
      </div>

      {video.transcript?.length ? (
        <details style={{ borderTop: "1px solid var(--hairline)" }}>
          <summary
            className="t-small"
            style={{ cursor: "pointer", padding: "12px 16px", fontWeight: 700, color: "var(--ink)" }}
          >
            {detailsLabel}
          </summary>
          <ol style={{ margin: 0, padding: "0 16px 16px 34px", color: "var(--ink-2)" }}>
            {video.transcript.map((line) => (
              <li key={line} className="t-small" style={{ marginBottom: 6 }}>
                {line}
              </li>
            ))}
          </ol>
        </details>
      ) : null}
    </section>
  );
}

export default function ModuleVideo({ video, accent = "var(--coral)" }) {
  const videos = Array.isArray(video) ? video.filter(Boolean) : video ? [video] : [];

  if (!videos.length) return null;

  return (
    <div style={{ display: "grid", gap: 16 }}>
      {videos.map((item, index) => (
        <VideoCard
          key={item.youtubeId || item.src || item.title}
          video={item}
          accent={accent}
          headingId={`module-video-heading-${index}`}
          videoNumber={index + 1}
          totalVideos={videos.length}
        />
      ))}
    </div>
  );
}
