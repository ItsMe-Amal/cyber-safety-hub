export default function RedFlagCallout({ flag }) {
  return (
    <aside
      className="anim-slide-right"
      style={{
        border: "1px solid var(--coral-200)",
        background: "var(--coral-50)",
        borderRadius: 14,
        padding: 12,
        display: "grid",
        gridTemplateColumns: "22px 1fr",
        gap: 10,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: 22,
          height: 22,
          borderRadius: 7,
          background: "var(--coral)",
          color: "white",
          display: "grid",
          placeItems: "center",
          fontWeight: 800,
          fontSize: 13,
        }}
      >
        !
      </span>
      <div>
        <div className="t-micro" style={{ color: "var(--coral-600)", marginBottom: 2 }}>
          Red flag · {flag.label}
        </div>
        <p className="t-small" style={{ margin: 0, color: "var(--ink-2)" }}>
          {flag.body}
        </p>
      </div>
    </aside>
  );
}
