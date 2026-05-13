export default function SimPreview() {
  return (
    <div
      style={{
        background: "white", borderRadius: 14, padding: 12,
        border: "1px solid var(--hairline)", boxShadow: "var(--sh-2)",
      }}
    >
      <div
        style={{
          display: "flex", alignItems: "center", gap: 8,
          paddingBottom: 8, borderBottom: "1px solid var(--hairline)",
        }}
      >
        <div
          style={{
            width: 24, height: 24, borderRadius: "50%",
            background: "var(--bg-warm)", display: "grid", placeItems: "center",
            fontSize: 11, fontWeight: 700, color: "var(--ink-3)",
          }}
        >
          SMS
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: "var(--ink-2)" }}>+61 4·· ··· 919</div>
        <span
          className="pill pill-outline"
          style={{ marginLeft: "auto", fontSize: 10, padding: "3px 8px" }}
        >
          unknown
        </span>
      </div>
      <div style={{ fontSize: 13, padding: "10px 0", color: "var(--ink-2)" }}>
        AusPost: outstanding toll fee $4.20. Settle within 24 hours to avoid penalty:{" "}
        <span className="mono" style={{ color: "var(--coral-600)" }}>auspost-toll.co/PAY</span>
      </div>
      <div
        style={{
          fontSize: 11, color: "var(--ink-3)",
          display: "flex", gap: 6, alignItems: "center",
        }}
      >
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--coral)" }} />
        2 red flags hiding in this message
      </div>
    </div>
  );
}