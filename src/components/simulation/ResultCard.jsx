import Link from "next/link";
import SupportPanel from "@/components/simulation/SupportPanel";

function NumberedInsight({ item, index, tone }) {
  const isSafe = tone === "safe";
  return (
    <article
      className="card"
      style={{
        padding: 14,
        display: "grid",
        gridTemplateColumns: "34px 1fr",
        gap: 12,
        borderLeft: isSafe ? "0" : "4px solid var(--coral)",
      }}
    >
      <span
        aria-hidden="true"
        className="mono"
        style={{
          width: 28,
          height: 28,
          borderRadius: 9,
          background: isSafe ? "var(--teal-50)" : "var(--coral-50)",
          color: isSafe ? "var(--teal-700)" : "var(--coral-600)",
          display: "grid",
          placeItems: "center",
          fontWeight: 900,
          fontSize: 12,
        }}
      >
        {index + 1}
      </span>
      <div>
        <div className="t-micro" style={{ color: isSafe ? "var(--teal-700)" : "var(--coral-600)", marginBottom: 3 }}>
          {item.label || item.title}
        </div>
        <p className="t-small" style={{ color: "var(--ink-2)", margin: 0 }}>
          {item.body}
        </p>
      </div>
    </article>
  );
}

function AnswerPath({ answers }) {
  if (!answers?.length) return null;

  return (
    <section className="card" aria-labelledby="answer-path-heading" style={{ padding: 18 }}>
      <div className="t-micro" style={{ color: "var(--ink-3)", marginBottom: 8 }}>
        Your path
      </div>
      <h2 id="answer-path-heading" className="t-h3" style={{ margin: 0 }}>
        Choices you made
      </h2>
      <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
        {answers.map((answer, index) => (
          <article
            key={`${answer.questionId}-${answer.choiceId}`}
            style={{
              border: "1px solid var(--hairline)",
              borderRadius: 14,
              padding: 12,
              display: "grid",
              gridTemplateColumns: "auto 1fr auto",
              gap: 10,
              alignItems: "start",
            }}
          >
            <span
              className="mono"
              aria-hidden="true"
              style={{
                width: 26,
                height: 26,
                borderRadius: 8,
                background: "var(--bg-warm)",
                color: "var(--ink-2)",
                display: "grid",
                placeItems: "center",
                fontWeight: 900,
                fontSize: 11,
              }}
            >
              {index + 1}
            </span>
            <div>
              <p className="t-small" style={{ margin: 0, color: "var(--ink)", fontWeight: 800 }}>
                {answer.label}
              </p>
              {answer.feedback && (
                <p className="t-small" style={{ margin: "4px 0 0", color: "var(--ink-3)" }}>
                  {answer.feedback}
                </p>
              )}
            </div>
            <span className={answer.isSafe ? "pill pill-teal" : "pill pill-coral"} style={{ fontSize: 10, padding: "4px 8px" }}>
              {answer.tag}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function ResultCard({ scenario, result, answers = [], onRestart }) {
  const isSafe = result === "safe";
  const data = isSafe ? scenario.safeResult : scenario.headsUpResult;

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <section
        aria-labelledby="simulation-result-title"
        style={{
          borderRadius: 24,
          padding: "26px 22px",
          background: isSafe ? "var(--trust-gradient)" : "linear-gradient(135deg, var(--coral-50), var(--coral-200))",
          color: isSafe ? "white" : "var(--ink)",
          boxShadow: isSafe ? "var(--sh-3)" : "var(--sh-2)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            right: -36,
            top: -34,
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: isSafe ? "rgba(255,255,255,0.08)" : "rgba(255,107,90,0.18)",
          }}
        />
        <div className="t-micro" style={{ opacity: 0.85, marginBottom: 10 }}>
          {data.label}
        </div>
        <h1 id="simulation-result-title" className="t-h1 md:!text-5xl" style={{ margin: 0, maxWidth: 560 }}>
          {data.title}
        </h1>
        <p className="t-body" style={{ margin: "12px 0 0", maxWidth: 640, opacity: isSafe ? 0.9 : 1 }}>
          {data.intro}
        </p>
      </section>

      <AnswerPath answers={answers} />

      {isSafe ? (
        <div className="md:grid md:grid-cols-[1fr_320px]" style={{ gap: 18, alignItems: "start" }}>
          <section aria-labelledby="red-flags-heading">
            <h2 id="red-flags-heading" className="t-h2" style={{ margin: "0 0 12px" }}>
              The three red flags
            </h2>
            <div style={{ display: "grid", gap: 12 }}>
              {data.redFlags.map((flag, index) => (
                <NumberedInsight key={flag.label} item={flag} index={index} tone="safe" />
              ))}
            </div>
          </section>
          <SupportPanel />
        </div>
      ) : (
        <div className="md:grid md:grid-cols-[1fr_320px]" style={{ gap: 18, alignItems: "start" }}>
          <div style={{ display: "grid", gap: 18 }}>
            <section aria-labelledby="counted-on-heading">
              <h2 id="counted-on-heading" className="t-h2" style={{ margin: "0 0 12px" }}>
                Three things they were counting on
              </h2>
              <div style={{ display: "grid", gap: 12 }}>
                {data.countedOn.map((item, index) => (
                  <NumberedInsight key={item.title} item={item} index={index} tone="heads-up" />
                ))}
              </div>
            </section>

            <section
              className="card"
              aria-labelledby="actual-play-heading"
              style={{ padding: 18, background: "var(--ink)", color: "white", borderColor: "var(--ink)" }}
            >
              <div className="t-micro" style={{ color: "var(--coral-200)", marginBottom: 8 }}>
                Here is the actual play
              </div>
              <h2 id="actual-play-heading" className="t-h3" style={{ margin: 0 }}>
                What to do instead
              </h2>
              <ol style={{ margin: "12px 0 0", paddingLeft: 18, display: "grid", gap: 8 }}>
                {data.play.map((step) => (
                  <li key={step} className="t-small" style={{ color: "rgba(255,255,255,0.88)" }}>
                    {step}
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside style={{ display: "grid", gap: 14 }}>
            <section className="card" aria-labelledby="how-play-works-heading" style={{ padding: 16 }}>
              <div className="t-micro" style={{ color: "var(--ink-3)", marginBottom: 8 }}>
                How the play works
              </div>
              <h2 id="how-play-works-heading" className="t-h3" style={{ margin: 0 }}>
                Pressure plus isolation
              </h2>
              <p className="t-small" style={{ color: "var(--ink-2)", margin: "8px 0 0" }}>
                {data.howItWorks}
              </p>
            </section>
            <SupportPanel />
          </aside>
        </div>
      )}

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button type="button" onClick={onRestart} className="btn btn-ghost">
          Try again
        </button>
        <Link href="/simulate" className="btn btn-primary" style={{ textDecoration: "none" }}>
          Back to scenarios →
        </Link>
      </div>
    </div>
  );
}
