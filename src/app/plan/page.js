import Link from "next/link";
import PlanActions from "@/components/plan/PlanActions";
import { FAMILY_PLAN_HELP, FAMILY_PLAN_STEPS, PRIVATE_TEMPLATE_SECTIONS } from "@/data/familyPlan";

export const metadata = {
  title: "Family Incident Plan - Cyber Safety Hub",
  description:
    "A privacy-safe, printable family incident plan template that does not collect family details.",
};

export default function FamilyPlanPage() {
  return (
    <>
      <style>{`
        @media print {
          aside, header, nav, footer, .no-print { display: none !important; }
          body { background: white !important; }
          main { padding: 0 !important; }
          .print-card { box-shadow: none !important; break-inside: avoid; }
          .print-page { max-width: none !important; padding: 0 !important; }
        }
      `}</style>
      <div className="print-page" style={{ padding: "20px 16px 40px", maxWidth: 1100, margin: "0 auto" }}>
        <section
          className="anim-slide-in"
          style={{
            background: "var(--trust-gradient)",
            color: "white",
            borderRadius: "var(--r-xl)",
            padding: "28px 24px",
            position: "relative",
            overflow: "hidden",
            boxShadow: "var(--sh-2)",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              right: -28,
              top: -42,
              width: 150,
              height: 150,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.08)",
            }}
          />
          <div className="t-micro" style={{ opacity: 0.82, marginBottom: 12 }}>
            PRIVACY-FIRST FAMILY PLAN
          </div>
          <h1 className="t-display-l" style={{ margin: 0, maxWidth: 620, color: "white" }}>
            A plan you can use without typing family details.
          </h1>
          <p style={{ margin: "14px 0 0", maxWidth: 690, opacity: 0.9 }}>
            This page does not ask for names, ages, contact details, or incident notes. Use it as a guide, then write private details on paper or in your own private notes.
          </p>
          <PlanActions />
        </section>

        <section
          className="card print-card"
          aria-labelledby="privacy-notice-title"
          style={{
            marginTop: 18,
            padding: 18,
            background: "var(--teal-50)",
            borderColor: "var(--teal-100)",
          }}
        >
          <div className="t-micro" style={{ color: "var(--teal-700)", marginBottom: 6 }}>
            NO DATA COLLECTION
          </div>
          <h2 id="privacy-notice-title" className="t-h3" style={{ margin: 0 }}>
            Keep personal details offline.
          </h2>
          <p style={{ color: "var(--ink-2)", margin: "8px 0 0", maxWidth: 820 }}>
            The previous family-plan idea asked for household details. This updated version removes the form completely so the website does not collect family information. The PDF is a blank template only.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.8fr]" style={{ gap: 18, marginTop: 24 }}>
          <section aria-labelledby="steps-title">
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "end", marginBottom: 12 }}>
              <div>
                <div className="t-micro" style={{ color: "var(--coral-600)", marginBottom: 6 }}>
                  FIRST RESPONSE
                </div>
                <h2 id="steps-title" className="t-h2" style={{ margin: 0 }}>
                  Safe steps, in order.
                </h2>
              </div>
              <Link href="/about" className="btn btn-sm btn-ghost no-print" style={{ textDecoration: "none" }}>
                Emergency resources
              </Link>
            </div>

            <div style={{ display: "grid", gap: 10 }}>
              {FAMILY_PLAN_STEPS.map((step) => (
                <article
                  key={step.id}
                  className="card print-card"
                  style={{ padding: 16, display: "grid", gridTemplateColumns: "auto 1fr", gap: 14 }}
                >
                  <div
                    className="mono"
                    aria-hidden="true"
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 12,
                      background: "var(--ink)",
                      color: "white",
                      display: "grid",
                      placeItems: "center",
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    {step.number}
                  </div>
                  <div>
                    <h3 className="t-h3" style={{ margin: 0 }}>
                      {step.title}
                    </h3>
                    <p style={{ margin: "6px 0 0", color: "var(--ink-2)" }}>{step.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <aside aria-labelledby="blank-template-title" style={{ display: "grid", gap: 14, alignContent: "start" }}>
            <section className="card print-card" style={{ padding: 18 }}>
              <div className="t-micro" style={{ color: "var(--ink-3)", marginBottom: 6 }}>
                PRINTABLE TEMPLATE
              </div>
              <h2 id="blank-template-title" className="t-h3" style={{ margin: 0 }}>
                Fill this in after printing.
              </h2>
              <p className="t-small" style={{ margin: "8px 0 14px", color: "var(--ink-2)" }}>
                These are placeholders only. Do not type personal family details into the website.
              </p>
              <div style={{ display: "grid", gap: 12 }}>
                {PRIVATE_TEMPLATE_SECTIONS.map((section) => (
                  <div key={section}>
                    <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 7 }}>{section}</div>
                    <div
                      aria-hidden="true"
                      style={{ height: 1, background: "var(--hairline)", marginBottom: 10 }}
                    />
                  </div>
                ))}
              </div>
            </section>

            <section className="card print-card" style={{ padding: 18 }} aria-labelledby="help-title">
              <div className="t-micro" style={{ color: "var(--teal-700)", marginBottom: 6 }}>
                AUSTRALIAN HELP
              </div>
              <h2 id="help-title" className="t-h3" style={{ margin: 0 }}>
                People who can help.
              </h2>
              <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
                {FAMILY_PLAN_HELP.map((service) => (
                  <div
                    key={service.name}
                    style={{
                      borderTop: "1px solid var(--hairline)",
                      paddingTop: 10,
                      display: "grid",
                      gap: 2,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline" }}>
                      <strong style={{ fontSize: 13 }}>{service.name}</strong>
                      <span className="mono" style={{ fontSize: 12, color: "var(--coral-600)", textAlign: "right" }}>
                        {service.contact}
                      </span>
                    </div>
                    <p className="t-small" style={{ margin: 0, color: "var(--ink-3)" }}>
                      {service.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </>
  );
}
