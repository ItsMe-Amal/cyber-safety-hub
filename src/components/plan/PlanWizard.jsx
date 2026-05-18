"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  DEFAULT_PLAN_VALUES,
  FAMILY_FIELDS,
  PLAN_COPY,
  PLAN_STEPS,
  RESPONSE_FIELDS,
} from "@/data/plan";
import { downloadFamilyPlanPdf } from "@/lib/planPdf";
import PlanField from "./PlanField";
import PlanPreview from "./PlanPreview";
import PlanStepper from "./PlanStepper";

function formatCopy(template, values) {
  return template.replaceAll("{step}", String(values.step));
}

function trimValues(values) {
  return Object.fromEntries(Object.entries(values).map(([key, value]) => [key, typeof value === "string" ? value.trim() : value]));
}

export default function PlanWizard() {
  const [stepIndex, setStepIndex] = useState(0);
  const [values, setValues] = useState(DEFAULT_PLAN_VALUES);
  const [errors, setErrors] = useState({});
  const [downloadState, setDownloadState] = useState("idle");

  const currentStep = PLAN_STEPS[stepIndex];
  const isFinalStep = stepIndex === PLAN_STEPS.length - 1;
  const fields = stepIndex === 0 ? FAMILY_FIELDS : RESPONSE_FIELDS;

  const heroSummary = useMemo(() => {
    if (!isFinalStep) return currentStep.intro;
    const household = values.householdName || "your household";
    const ages = values.youngestAge ? `kids ages ${values.youngestAge}` : "your kids";
    const contact = values.primaryContact || "your primary contact";
    return `Plan for ${household} - ${ages}. Primary contact: ${contact}.`;
  }, [currentStep.intro, isFinalStep, values]);

  function updateValue(id, value) {
    setValues((current) => ({ ...current, [id]: value }));
    setErrors((current) => {
      if (!current[id]) return current;
      const next = { ...current };
      delete next[id];
      delete next.form;
      return next;
    });
  }

  function validateFirstStep() {
    const trimmed = trimValues(values);
    const nextErrors = {};

    if (!trimmed.householdName) nextErrors.householdName = PLAN_COPY.validation.householdName;
    if (!trimmed.primaryContact) nextErrors.primaryContact = PLAN_COPY.validation.primaryContact;

    if (Object.keys(nextErrors).length > 0) {
      nextErrors.form = PLAN_COPY.validation.title;
      setErrors(nextErrors);
      return false;
    }

    setValues(trimmed);
    setErrors({});
    return true;
  }

  function goNext() {
    if (stepIndex === 0 && !validateFirstStep()) return;
    setStepIndex((current) => Math.min(current + 1, PLAN_STEPS.length - 1));
    window.requestAnimationFrame(() => {
      document.getElementById("plan-step-heading")?.focus();
    });
  }

  function goBack() {
    setErrors({});
    setStepIndex((current) => Math.max(current - 1, 0));
    window.requestAnimationFrame(() => {
      document.getElementById("plan-step-heading")?.focus();
    });
  }

  async function handleDownload() {
    setDownloadState("busy");
    try {
      await downloadFamilyPlanPdf(trimValues(values));
      setDownloadState("done");
    } catch (error) {
      console.error(error);
      setDownloadState("error");
    }
  }

  return (
    <div style={{ padding: "14px 16px 34px", maxWidth: 980, margin: "0 auto" }}>
      <div
        className="md:hidden"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          minHeight: 42,
          marginBottom: 10,
        }}
      >
        <Link
          href="/"
          aria-label={PLAN_COPY.backToHomeLabel}
          style={{ color: "var(--ink)", textDecoration: "none", display: "inline-flex", alignItems: "center" }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 4 6 9l5 5" />
          </svg>
        </Link>
        <div style={{ fontWeight: 700, fontSize: 14 }}>{PLAN_COPY.pageTitle}</div>
      </div>

      <section
        className="anim-slide-in"
        aria-labelledby="plan-step-heading"
        style={{
          background: "var(--trust-gradient)",
          color: "white",
          borderRadius: "var(--r-xl)",
          padding: "22px 22px 24px",
          boxShadow: "var(--sh-3)",
          overflow: "hidden",
          position: "relative",
          margin: "0 auto 22px",
          maxWidth: 760,
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            width: 170,
            height: 170,
            borderRadius: "50%",
            right: -48,
            top: -64,
            background: "rgba(20,184,166,0.2)",
          }}
        />
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 16, marginBottom: 16 }}>
            <span className="t-micro" style={{ opacity: 0.9 }}>
              {formatCopy(PLAN_COPY.eyebrow, { step: stepIndex + 1 })}
            </span>
            <span className="mono" style={{ opacity: 0.82, fontSize: 12 }}>
              {formatCopy(PLAN_COPY.counter, { step: stepIndex + 1 })}
            </span>
          </div>
          <PlanStepper steps={PLAN_STEPS} currentStep={stepIndex} />
          <h1
            id="plan-step-heading"
            tabIndex="-1"
            className="t-h1 md:!text-4xl"
            style={{ margin: "12px 0 8px", color: "white", maxWidth: 560 }}
          >
            {currentStep.title}
          </h1>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.86)", maxWidth: 610, fontSize: 14 }}>
            {heroSummary}
          </p>
        </div>
      </section>

      {errors.form && (
        <div
          role="alert"
          className="card"
          style={{
            maxWidth: 760,
            margin: "0 auto 16px",
            padding: 14,
            borderColor: "var(--coral-200)",
            background: "var(--coral-50)",
            color: "var(--coral-600)",
            fontWeight: 700,
          }}
        >
          {errors.form}
        </div>
      )}

      {!isFinalStep ? (
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            goNext();
          }}
          style={{ maxWidth: 760, margin: "0 auto" }}
        >
          <div className="grid md:grid-cols-2" style={{ gap: 16 }}>
            {fields.map((field) => {
              const wide = field.type === "choice" || field.id === "state";
              return (
                <div key={field.id} className={wide ? "md:col-span-2" : undefined}>
                  <PlanField
                    field={field}
                    value={values[field.id]}
                    onChange={updateValue}
                    error={errors[field.id]}
                  />
                </div>
              );
            })}
          </div>

          <p style={{ margin: "18px 0 0", color: "var(--ink-3)", fontSize: 12 }}>
            {PLAN_COPY.privacyNote}
          </p>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 24 }}>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={goBack}
              disabled={stepIndex === 0}
              style={{ opacity: stepIndex === 0 ? 0.55 : 1, cursor: stepIndex === 0 ? "not-allowed" : "pointer" }}
            >
              {PLAN_COPY.buttons.back}
            </button>
            <button type="submit" className="btn btn-primary">
              {stepIndex === PLAN_STEPS.length - 2 ? PLAN_COPY.buttons.review : PLAN_COPY.buttons.continue}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 3 L9 7 L5 11" />
              </svg>
            </button>
          </div>
        </form>
      ) : (
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          <PlanPreview values={trimValues(values)} />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
              marginTop: 22,
            }}
          >
            <button type="button" className="btn btn-ghost" onClick={goBack}>
              {PLAN_COPY.buttons.edit}
            </button>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "flex-end" }}>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  setValues(DEFAULT_PLAN_VALUES);
                  setErrors({});
                  setDownloadState("idle");
                  setStepIndex(0);
                }}
              >
                {PLAN_COPY.buttons.restart}
              </button>
              <button type="button" className="btn btn-primary" onClick={handleDownload} disabled={downloadState === "busy"}>
                {downloadState === "busy" ? "Preparing PDF..." : PLAN_COPY.buttons.download}
                <svg width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 3v8" />
                  <path d="m5.5 8 3.5 3.5L12.5 8" />
                  <path d="M4 15h10" />
                </svg>
              </button>
            </div>
          </div>

          {downloadState === "error" && (
            <p role="alert" style={{ color: "var(--coral-600)", fontSize: 13, marginTop: 12, fontWeight: 700 }}>
              The PDF could not be created in this browser. Please try again or print the page.
            </p>
          )}
          {downloadState === "done" && (
            <p role="status" style={{ color: "var(--teal-700)", fontSize: 13, marginTop: 12, fontWeight: 700 }}>
              PDF downloaded. Keep a copy somewhere visible.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
