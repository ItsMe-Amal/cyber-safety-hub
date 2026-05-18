import ScenarioSelectionCard from "@/components/simulation/ScenarioSelectionCard";
import { SCENARIOS } from "@/data/scenarios";

export const metadata = {
  title: "Simulations - Cyber Safety Hub",
  description: "Eight no-score, no-shame threat simulations for Australian families.",
};

export default function SimulationsPage() {
  return (
    <div style={{ padding: "22px 16px 34px", maxWidth: 1100, margin: "0 auto" }}>
      <header style={{ maxWidth: 760, marginBottom: 24 }}>
        <div className="t-micro" style={{ color: "var(--coral-600)", marginBottom: 8 }}>
          Train your gut
        </div>
        <h1 className="t-h1 md:!text-4xl" style={{ margin: 0 }}>
          Eight scenarios. No score, no shame.
        </h1>
        <p className="t-body" style={{ color: "var(--ink-2)", margin: "10px 0 0" }}>
          You will see what landed, why it worked, and what to do instead. Step away any time.
        </p>
      </header>

      <section aria-label="Choose a simulation" className="md:grid md:grid-cols-3" style={{ display: "grid", gap: 16 }}>
        {SCENARIOS.map((scenario) => (
          <ScenarioSelectionCard key={scenario.id} scenario={scenario} />
        ))}
      </section>

      <aside
        className="card"
        style={{
          marginTop: 18,
          padding: 14,
          display: "flex",
          gap: 10,
          alignItems: "flex-start",
          background: "var(--bg-warm)",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: 22,
            height: 22,
            borderRadius: "50%",
            background: "white",
            border: "1px solid var(--hairline)",
            display: "grid",
            placeItems: "center",
            color: "var(--ink-3)",
            fontWeight: 800,
            flexShrink: 0,
          }}
        >
          i
        </span>
        <p className="t-small" style={{ color: "var(--ink-2)", margin: 0 }}>
          Simulations are written by the project team for learning and reflection. Nothing here is a real message, and there is no score or shame.
        </p>
      </aside>
    </div>
  );
}
