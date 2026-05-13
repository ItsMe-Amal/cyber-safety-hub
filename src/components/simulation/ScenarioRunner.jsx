"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ResultCard from "@/components/simulation/ResultCard";
import ScenarioPhone from "@/components/simulation/ScenarioPhone";

function getQuestions(scenario) {
  return scenario.questions?.length
    ? scenario.questions
    : [{ id: "single", title: "Your move", messages: scenario.messages, choices: scenario.choices }];
}

function ProgressPill({ currentStep, totalQuestions, result }) {
  if (result) {
    return (
      <span className="pill pill-teal" aria-current="step" style={{ fontSize: 11 }}>
        Result
      </span>
    );
  }

  return (
    <div aria-label="Simulation progress" style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <span className="pill pill-coral" aria-current="step" style={{ fontSize: 11 }}>
        Question {currentStep + 1} of {totalQuestions}
      </span>
      <span className="t-small" style={{ color: "var(--ink-3)", fontWeight: 800 }}>
        {Math.round((currentStep / totalQuestions) * 100)}% complete
      </span>
    </div>
  );
}

function ScenarioInformation({ scenario, paused, onPauseToggle, currentStep, totalQuestions, currentQuestion }) {
  return (
    <aside style={{ display: "grid", gap: 14 }}>
      <section className="card" aria-labelledby="scenario-info-heading" style={{ padding: 18 }}>
        <div className="t-micro" style={{ color: scenario.color, marginBottom: 8 }}>
          Scenario {scenario.number} · {scenario.difficulty} · {scenario.duration}
        </div>
        <h2 id="scenario-info-heading" className="t-h2" style={{ margin: 0 }}>
          {scenario.title}
        </h2>
        <p className="t-body" style={{ color: "var(--ink-2)", margin: "8px 0 0" }}>
          {scenario.intro}
        </p>
      </section>

      <section className="card" aria-labelledby="current-question-heading" style={{ padding: 18 }}>
        <div className="t-micro" style={{ color: scenario.color, marginBottom: 8 }}>
          Question {currentStep + 1} of {totalQuestions}
        </div>
        <h2 id="current-question-heading" className="t-h3" style={{ margin: 0 }}>
          {currentQuestion.title}
        </h2>
        <p className="t-small" style={{ color: "var(--ink-2)", margin: "8px 0 0" }}>
          {currentQuestion.instruction || "Choose the safest next move before the scenario continues."}
        </p>
      </section>

      <section className="card" aria-labelledby="look-for-heading" style={{ padding: 18, background: "var(--bg-warm)" }}>
        <div className="t-micro" style={{ color: "var(--ink-3)", marginBottom: 8 }}>
          What to look for
        </div>
        <h2 id="look-for-heading" className="t-h3" style={{ margin: 0 }}>
          Pause before you act
        </h2>
        <ul style={{ margin: "10px 0 0", paddingLeft: 18, display: "grid", gap: 8 }}>
          {scenario.lookFor.map((item) => (
            <li key={item} className="t-small" style={{ color: "var(--ink-2)" }}>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="card" aria-labelledby="step-away-heading" style={{ padding: 18 }}>
        <div className="t-micro" style={{ color: "var(--ink-3)", marginBottom: 8 }}>
          Step away any time
        </div>
        <h2 id="step-away-heading" className="t-h3" style={{ margin: 0 }}>
          You stay in control
        </h2>
        <p className="t-small" style={{ color: "var(--ink-2)", margin: "8px 0 14px" }}>
          You can pause, exit, or come back later. Your progress saves automatically on this device.
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button type="button" onClick={onPauseToggle} className="btn btn-ghost btn-sm">
            {paused ? "Resume" : "Pause"}
          </button>
          <Link href="/simulate" className="btn btn-ghost btn-sm" style={{ textDecoration: "none" }}>
            Exit scenario
          </Link>
        </div>
      </section>
    </aside>
  );
}

export default function ScenarioRunner({ scenario }) {
  const questions = useMemo(() => getQuestions(scenario), [scenario]);
  const storageKey = useMemo(() => `csh-scenario-${scenario.id}`, [scenario.id]);
  const [result, setResult] = useState(null);
  const [paused, setPaused] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const timer = window.setTimeout(() => {
      const saved = window.localStorage.getItem(storageKey);

      if (saved === "safe" || saved === "heads-up") {
        setResult(saved);
      } else if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed?.result === "safe" || parsed?.result === "heads-up") {
            setResult(parsed.result);
          }
          if (Number.isInteger(parsed?.currentStep)) {
            setCurrentStep(Math.min(Math.max(parsed.currentStep, 0), questions.length - 1));
          }
          if (Array.isArray(parsed?.answers)) {
            setAnswers(parsed.answers.slice(0, questions.length));
          }
        } catch {
          window.localStorage.removeItem(storageKey);
        }
      }

      setHasLoaded(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [questions.length, storageKey]);

  function saveProgress(nextStep, nextAnswers, nextResult = null) {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(
      storageKey,
      JSON.stringify({
        currentStep: nextStep,
        answers: nextAnswers,
        result: nextResult,
      })
    );
  }

  function handleChoose(choice, question) {
    const isSafe = choice.isSafe ?? choice.tag?.toLowerCase() === "safe";
    const nextAnswers = [
      ...answers,
      {
        questionId: question.id,
        choiceId: choice.id,
        label: choice.label,
        tag: choice.tag,
        isSafe,
        feedback: choice.feedback || choice.helper,
      },
    ];

    setPaused(false);

    if (currentStep < questions.length - 1) {
      const nextStep = currentStep + 1;
      setAnswers(nextAnswers);
      setCurrentStep(nextStep);
      saveProgress(nextStep, nextAnswers, null);
      return;
    }

    const finalResult = nextAnswers.every((answer) => answer.isSafe) ? "safe" : "heads-up";
    setAnswers(nextAnswers);
    setResult(finalResult);
    saveProgress(currentStep, nextAnswers, finalResult);
  }

  function handleBackQuestion() {
    if (currentStep === 0) return;
    const nextStep = currentStep - 1;
    const nextAnswers = answers.slice(0, -1);
    setCurrentStep(nextStep);
    setAnswers(nextAnswers);
    setResult(null);
    setPaused(false);
    saveProgress(nextStep, nextAnswers, null);
  }

  function handleRestart() {
    setResult(null);
    setPaused(false);
    setCurrentStep(0);
    setAnswers([]);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(storageKey);
    }
  }

  if (result) {
    return (
      <div style={{ padding: "22px 16px 34px", maxWidth: 1100, margin: "0 auto" }}>
        <ResultCard scenario={scenario} result={result} answers={answers} onRestart={handleRestart} />
      </div>
    );
  }

  const currentQuestion = questions[currentStep];

  return (
    <div style={{ padding: "18px 16px 34px", maxWidth: 1100, margin: "0 auto" }}>
      <header style={{ display: "grid", gap: 14, marginBottom: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <Link href="/simulate" className="t-small" style={{ color: "var(--coral-600)", textDecoration: "none", fontWeight: 800 }}>
            ← Exit
          </Link>
          <ProgressPill currentStep={currentStep} totalQuestions={questions.length} result={result} />
          <button type="button" onClick={() => setPaused((value) => !value)} className="btn btn-ghost btn-sm">
            {paused ? "Resume" : "Pause"}
          </button>
        </div>
        <div className="md:hidden">
          <div className="t-micro" style={{ color: scenario.color, marginBottom: 8 }}>
            Scenario {scenario.number} · {scenario.difficulty} · {scenario.duration}
          </div>
          <h1 className="t-h1" style={{ margin: 0 }}>
            {scenario.title}
          </h1>
          <p className="t-small" style={{ color: "var(--ink-2)", margin: "8px 0 0" }}>
            {scenario.intro}
          </p>
        </div>
      </header>

      <div className="md:grid md:grid-cols-[420px_1fr]" style={{ gap: 22, alignItems: "start" }}>
        <div style={{ display: "grid", gap: 12 }}>
          <ScenarioPhone
            scenario={scenario}
            onChoose={handleChoose}
            paused={paused}
            currentStep={currentStep}
            answers={answers}
          />
          {currentStep > 0 && (
            <button type="button" onClick={handleBackQuestion} className="btn btn-ghost btn-sm" style={{ width: "fit-content", margin: "0 auto" }}>
              ← Back one question
            </button>
          )}
        </div>
        <div className="hidden md:block">
          <h1 className="sr-only">{scenario.title}</h1>
          <ScenarioInformation
            scenario={scenario}
            paused={paused}
            onPauseToggle={() => setPaused((value) => !value)}
            currentStep={currentStep}
            totalQuestions={questions.length}
            currentQuestion={currentQuestion}
          />
        </div>
      </div>

      <p className="t-small" aria-live="polite" style={{ color: "var(--ink-3)", marginTop: 16 }}>
        {hasLoaded ? "Progress is saved on this device only." : "Loading saved progress..."}
      </p>
    </div>
  );
}
