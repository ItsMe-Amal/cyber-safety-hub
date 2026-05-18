import Link from "next/link";
import ModuleArt from "@/components/ui/ModuleArt";

export default function ScenarioSelectionCard({ scenario }) {
  return (
    <article
      className="card card-hover"
      style={{
        padding: 18,
        overflow: "hidden",
        position: "relative",
        display: "grid",
        gap: 14,
        minHeight: 250,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: -18,
          top: -20,
          opacity: 0.92,
        }}
      >
        <ModuleArt cat={scenario.category} size={110} />
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>
        <div className="t-micro" style={{ color: "var(--ink-3)", marginBottom: 8 }}>
          {scenario.eyebrow}
        </div>
        <h2 className="t-h2" style={{ margin: 0, maxWidth: 260 }}>
          {scenario.title}
        </h2>
        <p className="t-body" style={{ color: "var(--ink-2)", margin: "10px 0 0", maxWidth: 300 }}>
          {scenario.description}
        </p>
      </div>

      <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <span className={scenario.difficulty === "Easy" ? "pill pill-teal" : scenario.difficulty === "Hard" ? "pill pill-coral" : "pill"}>
            {scenario.difficulty}
          </span>
          <span className="pill pill-outline">{scenario.duration}</span>
        </div>
        <Link
          href={`/simulate/${scenario.id}`}
          className="btn btn-primary btn-sm"
          style={{ textDecoration: "none" }}
          aria-label={`Begin ${scenario.title}`}
        >
          Begin →
        </Link>
      </div>
    </article>
  );
}
