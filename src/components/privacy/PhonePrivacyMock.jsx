function RowControl({ type, active }) {
  if (type === "tap") {
    return (
      <span
        aria-hidden="true"
        className="mono"
        style={{ color: "var(--coral-600)", fontSize: 10, fontWeight: 700 }}
      >
        tap here
      </span>
    );
  }

  if (type === "toggle") {
    return (
      <span
        aria-hidden="true"
        style={{
          width: 26,
          height: 15,
          borderRadius: 999,
          background: active ? "var(--teal)" : "var(--hairline)",
          border: "1px solid rgba(15, 23, 42, 0.08)",
          position: "relative",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            position: "absolute",
            top: 2,
            left: active ? 13 : 2,
            width: 9,
            height: 9,
            borderRadius: "50%",
            background: "white",
            boxShadow: "var(--sh-1)",
          }}
        />
      </span>
    );
  }

  return <span aria-hidden="true" style={{ width: 24 }} />;
}

export default function PhonePrivacyMock({ guide, currentStep }) {
  const rows = guide.phone.rows.map((row) => ({
    ...row,
    highlight: row.label === currentStep.highlightLabel || row.highlight,
  }));

  return (
    <section aria-label={`${guide.platform} settings preview`}>
      <div
        style={{
          width: "100%",
          maxWidth: 330,
          margin: "0 auto",
          border: "6px solid var(--ink)",
          borderRadius: 34,
          background: "white",
          boxShadow: "var(--sh-3)",
          overflow: "hidden",
        }}
      >
        <div
          className="mono"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 16px 6px",
            fontSize: 10,
            color: "var(--ink)",
          }}
        >
          <span>9:41</span>
          <span aria-hidden="true">▮▮ ◉</span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 18px 12px",
            borderBottom: "1px solid var(--hairline)",
          }}
        >
          <span aria-hidden="true" style={{ color: "var(--ink-3)", fontSize: 18 }}>‹</span>
          <h2 className="t-small" style={{ margin: 0, fontWeight: 800 }}>
            {guide.phone.title}
          </h2>
        </div>

        <div style={{ padding: "8px 10px 16px" }}>
          {rows.map((row) => (
            <div
              key={row.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                minHeight: 54,
                padding: "8px 10px",
                borderRadius: 12,
                background: row.highlight ? guide.soft : "transparent",
                border: row.highlight ? `1px solid ${guide.accent}` : "1px solid transparent",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 8,
                  display: "grid",
                  placeItems: "center",
                  background: row.highlight ? "white" : "var(--bg-warm)",
                  color: row.highlight ? guide.accent : "var(--ink-3)",
                  fontSize: 12,
                  flexShrink: 0,
                }}
              >
                {row.icon}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 750 }}>{row.label}</div>
                <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 1 }}>
                  {row.helper}
                </div>
              </div>
              <RowControl type={row.control} active={row.highlight} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
