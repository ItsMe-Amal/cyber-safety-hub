export default function InfoPanel({ title, points, variant = "light" }) {
  const isDark = variant === "dark";

  return (
    <section
      className="card"
      aria-labelledby={`${title.toLowerCase().replaceAll(" ", "-")}-heading`}
      style={{
        padding: 22,
        background: isDark ? "var(--ink)" : "var(--bg-warm)",
        borderColor: isDark ? "var(--ink)" : "var(--hairline)",
        color: isDark ? "white" : "var(--ink)",
        boxShadow: isDark ? "var(--sh-2)" : "var(--sh-1)",
      }}
    >
      <h2
        id={`${title.toLowerCase().replaceAll(" ", "-")}-heading`}
        className="t-micro"
        style={{
          margin: "0 0 12px",
          color: isDark ? "rgba(255,255,255,0.72)" : "var(--ink-3)",
        }}
      >
        {title}
      </h2>
      <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8 }}>
        {points.map((point) => (
          <li
            key={point}
            className="t-small"
            style={{ color: isDark ? "rgba(255,255,255,0.86)" : "var(--ink-2)" }}
          >
            {point}
          </li>
        ))}
      </ul>
    </section>
  );
}
