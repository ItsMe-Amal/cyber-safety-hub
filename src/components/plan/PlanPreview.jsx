import { HELP_RESOURCES, PLAN_ACTIONS, PLAN_NOTICES, PLAN_SUMMARY_LABELS } from "@/data/plan";

function fillTemplate(text, values) {
  return text
    .replaceAll("{primaryContact}", values.primaryContact || "your primary contact")
    .replaceAll("{familyPhrase}", values.familyPhrase || "Pause and show me")
    .replaceAll("{firstPlatform}", values.firstPlatform || "the platform where it happened");
}

function summaryValue(id, values) {
  const value = values[id];
  if (!value) return "Add after download";
  return value;
}

export default function PlanPreview({ values }) {
  const summaryItems = Object.entries(PLAN_SUMMARY_LABELS);

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <section aria-labelledby="plan-six-steps">
        <h2 id="plan-six-steps" className="t-h2" style={{ margin: "0 0 12px" }}>
          Six steps. In order.
        </h2>
        <div style={{ display: "grid", gap: 10 }}>
          {PLAN_ACTIONS.map((action, index) => (
            <article
              key={action.title}
              className="card"
              style={{
                display: "grid",
                gridTemplateColumns: "34px 1fr",
                gap: 12,
                padding: 14,
                alignItems: "start",
              }}
            >
              <span
                className="mono"
                aria-hidden="true"
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: index < 3 ? "var(--ink)" : "var(--teal-50)",
                  color: index < 3 ? "white" : "var(--teal-700)",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                {index + 1}
              </span>
              <div>
                <h3 className="t-small" style={{ margin: 0, color: "var(--ink)", fontWeight: 800 }}>
                  {fillTemplate(action.title, values)}
                </h3>
                <p style={{ margin: "4px 0 0", color: "var(--ink-2)", fontSize: 13 }}>
                  {fillTemplate(action.body, values)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="grid md:grid-cols-[1.1fr_0.9fr]" style={{ gap: 14 }}>
        <section className="card" style={{ padding: 16 }} aria-labelledby="plan-summary">
          <h2 id="plan-summary" className="t-h3" style={{ margin: "0 0 12px" }}>
            Your details
          </h2>
          <dl className="grid md:grid-cols-2" style={{ gap: 10, margin: 0 }}>
            {summaryItems.map(([id, label]) => (
              <div key={id} style={{ borderBottom: "1px solid var(--hairline)", paddingBottom: 8 }}>
                <dt className="t-micro" style={{ color: "var(--ink-3)", marginBottom: 2 }}>
                  {label}
                </dt>
                <dd style={{ margin: 0, color: "var(--ink)", fontWeight: 700, fontSize: 13 }}>
                  {summaryValue(id, values)}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <aside className="card" style={{ padding: 16 }} aria-labelledby="plan-help">
          <div className="t-micro" style={{ color: "var(--teal-700)", marginBottom: 4 }}>
            If you need someone now
          </div>
          <h2 id="plan-help" className="t-h3" style={{ margin: "0 0 10px" }}>
            People who can help - Australia
          </h2>
          <div style={{ display: "grid", gap: 8 }}>
            {HELP_RESOURCES.slice(0, 4).map((resource) => (
              <div
                key={resource.name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 12,
                  borderTop: "1px solid var(--hairline)",
                  paddingTop: 8,
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800 }}>{resource.name}</div>
                  <div style={{ fontSize: 12, color: "var(--ink-3)" }}>{resource.detail}</div>
                </div>
                <div className="mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--coral-600)", textAlign: "right" }}>
                  {resource.contact}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <p className="card" style={{ margin: 0, padding: 14, color: "var(--ink-2)", fontSize: 13, background: "var(--bg-warm)" }}>
        {PLAN_NOTICES.notCrisis}
      </p>
    </div>
  );
}
