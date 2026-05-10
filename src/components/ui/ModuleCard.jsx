import Link from "next/link";
import ModuleArt from "./ModuleArt";

export default function ModuleCard({ m }) {
  return (
    <Link
      href={`/modules/${m.slug}`}
      className="card card-hover"
      style={{
        display: "block", overflow: "hidden", textDecoration: "none",
        color: "inherit",
      }}
    >
      <div style={{ height: 6, background: m.color }} />
      <div style={{ padding: 16, display: "flex", gap: 14, alignItems: "flex-start" }}>
        <div
          style={{
            background: m.soft, borderRadius: 14, padding: 8, flexShrink: 0,
          }}
        >
          <ModuleArt cat={m.cat} size={56} />
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div className="t-h3" style={{ marginBottom: 4 }}>{m.title}</div>
          <p style={{ color: "var(--ink-2)", fontSize: 13, margin: 0, marginBottom: 10 }}>
            {m.blurb}
          </p>
          <div
            style={{
              display: "flex", gap: 8, alignItems: "center", justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", gap: 6 }}>
              <span className="pill">{m.minutes} min</span>
              <span className="pill pill-outline">{m.lessons} topics</span>
            </div>
            <div
              style={{
                color: m.color, display: "flex", alignItems: "center", gap: 4,
                fontWeight: 700, fontSize: 13,
              }}
            >
              Start
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 3 L9 7 L5 11" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}