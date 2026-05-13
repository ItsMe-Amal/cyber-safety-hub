"use client";

import { useMemo, useState } from "react";
import PlatformTabs from "@/components/privacy/PlatformTabs";
import PhonePrivacyMock from "@/components/privacy/PhonePrivacyMock";

export default function PrivacyWalkthrough({ guide }) {
  const initialStep = Math.min(guide.startStepIndex ?? 0, guide.steps.length - 1);
  const [current, setCurrent] = useState(initialStep);
  const [paused, setPaused] = useState(false);
  const [completed, setCompleted] = useState(false);

  const totalSteps = guide.steps.length;
  const currentStep = guide.steps[current];
  const isLastStep = current === totalSteps - 1;
  const previousDisabled = current === 0 && !completed;
  const nextLabel = completed ? "Review again" : isLastStep ? "Finish" : currentStep.action;
  const percent = useMemo(() => {
    if (completed) return 100;
    return Math.round((current / totalSteps) * 100);
  }, [completed, current, totalSteps]);

  function goBack() {
    setPaused(false);

    if (completed) {
      setCompleted(false);
      return;
    }

    setCurrent((value) => Math.max(0, value - 1));
  }

  function goNext() {
    setPaused(false);

    if (completed) {
      setCompleted(false);
      setCurrent(0);
      return;
    }

    if (isLastStep) {
      setCompleted(true);
      return;
    }

    setCurrent((value) => Math.min(totalSteps - 1, value + 1));
  }

  return (
    <div style={{ padding: "20px 16px 36px", maxWidth: 1100, margin: "0 auto" }}>
      <section aria-labelledby="privacy-title" className="anim-slide-in">
        <div className="md:flex md:items-end md:justify-between md:gap-8" style={{ marginBottom: 24 }}>
          <div style={{ maxWidth: 620 }}>
            <p className="t-micro" style={{ color: guide.accent, margin: 0, marginBottom: 8 }}>
              {guide.eyebrow}
            </p>
            <h1 id="privacy-title" className="t-h1 md:!text-4xl" style={{ margin: 0, maxWidth: 560 }}>
              {guide.title}
            </h1>
            <p className="t-body" style={{ color: "var(--ink-2)", margin: "12px 0 0", maxWidth: 680 }}>
              {guide.intro}
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <PlatformTabs activeSlug={guide.slug} />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            marginBottom: 10,
          }}
        >
          <p className="t-micro" style={{ color: guide.accent, margin: 0 }}>
            {completed ? "Walkthrough complete" : `Step ${current + 1} of ${totalSteps}`}
          </p>
          <p className="t-small mono" style={{ margin: 0, color: "var(--ink-3)" }}>
            {percent}% complete
          </p>
        </div>

        <div
          aria-hidden="true"
          style={{
            height: 6,
            borderRadius: 999,
            background: "var(--hairline)",
            overflow: "hidden",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              width: `${Math.max(percent, 8)}%`,
              height: "100%",
              background: guide.accent,
              borderRadius: 999,
              transition: "width .2s ease",
            }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr]" style={{ gap: 28, alignItems: "start" }}>
          <PhonePrivacyMock guide={guide} currentStep={currentStep} />

          <div style={{ display: "grid", gap: 14 }}>
            <article className="card" style={{ padding: 24 }}>
              {completed ? (
                <>
                  <p className="t-micro" style={{ margin: 0, marginBottom: 10, color: "var(--teal-700)" }}>
                    Walkthrough complete
                  </p>
                  <h2 className="t-h2" style={{ margin: 0, marginBottom: 10 }}>
                    Nice work — this privacy check is done.
                  </h2>
                  <p className="t-body" style={{ margin: 0, color: "var(--ink-2)" }}>
                    You have reviewed the key {guide.platform} settings families should check first. Use the official support link below if the app menu has changed.
                  </p>

                  <aside
                    style={{
                      marginTop: 18,
                      padding: 16,
                      borderRadius: "var(--r-md)",
                      background: "var(--teal-50)",
                      border: "1px solid var(--teal)",
                    }}
                  >
                    <p className="t-micro" style={{ margin: 0, marginBottom: 6, color: "var(--teal-700)" }}>
                      What to do next
                    </p>
                    <p className="t-small" style={{ margin: 0, color: "var(--ink-2)" }}>
                      Sit with the teen, quickly review who can contact them, and agree that screenshots come before blocking if something unsafe appears.
                    </p>
                  </aside>
                </>
              ) : (
                <>
                  <p className="t-micro" style={{ margin: 0, marginBottom: 10, color: guide.accent }}>
                    {currentStep.label}
                  </p>
                  <h2 className="t-h2" style={{ margin: 0, marginBottom: 10 }}>
                    {currentStep.title}
                  </h2>
                  <p className="t-body" style={{ margin: 0, color: "var(--ink-2)" }}>
                    {currentStep.body}
                  </p>

                  <aside
                    style={{
                      marginTop: 18,
                      padding: 16,
                      borderRadius: "var(--r-md)",
                      background: guide.soft,
                      border: `1px solid ${guide.accent}`,
                    }}
                  >
                    <p className="t-micro" style={{ margin: 0, marginBottom: 6, color: guide.accent }}>
                      Why this matters
                    </p>
                    <p className="t-small" style={{ margin: 0, color: "var(--ink-2)" }}>
                      {currentStep.why}
                    </p>
                  </aside>
                </>
              )}

              {paused && !completed && (
                <p
                  role="status"
                  className="t-small"
                  style={{
                    margin: "16px 0 0",
                    color: "var(--ink-2)",
                    background: "var(--bg-warm)",
                    borderRadius: "var(--r-sm)",
                    padding: 12,
                  }}
                >
                  Paused. No score, no shame — come back when you are ready.
                </p>
              )}

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 20 }}>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={goBack}
                  disabled={previousDisabled}
                  style={{ opacity: previousDisabled ? 0.5 : 1, cursor: previousDisabled ? "not-allowed" : "pointer" }}
                >
                  {completed ? "← Review last step" : "← Back"}
                </button>
                <button type="button" className="btn btn-primary" onClick={goNext}>
                  {nextLabel} →
                </button>
                {!completed && (
                  <button type="button" className="btn btn-ghost" onClick={() => setPaused((value) => !value)}>
                    {paused ? "Resume" : "Pause"}
                  </button>
                )}
              </div>
            </article>

            <aside
              className="card"
              style={{
                padding: 16,
                background: "var(--bg-warm)",
                borderStyle: "dashed",
              }}
            >
              <p className="t-small" style={{ margin: 0, color: "var(--ink-2)" }}>
                ↻ {guide.note}
              </p>
            </aside>

            <aside className="card" style={{ padding: 16 }}>
              <p className="t-micro" style={{ margin: 0, marginBottom: 8, color: "var(--ink-3)" }}>
                Re-check if menus move
              </p>
              <a
                href={guide.officialUrl}
                target="_blank"
                rel="noreferrer"
                style={{ color: guide.accent, fontWeight: 700, textDecoration: "none" }}
              >
                {guide.officialHelp} →
              </a>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
