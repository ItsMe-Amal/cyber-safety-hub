export default function Stat({ value, label }) {
  return (
    <div
      style={{
        background: "var(--bg-warm)", borderRadius: 14, padding: "14px 14px",
      }}
    >
      <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}>{value}</div>
      <div style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 2, lineHeight: 1.35 }}>{label}</div>
    </div>
  );
}