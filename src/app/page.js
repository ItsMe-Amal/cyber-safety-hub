import Link from "next/link";
import { MODULES } from "@/data/modules";
import CoralHero from "@/components/ui/CoralHero";
import SimPreview from "@/components/ui/SimPreview";
import Stat from "@/components/ui/Stat";
import QuickIcon from "@/components/ui/QuickIcon";
import ModuleCard from "@/components/ui/ModuleCard";

const QUICK_ACTIONS = [
  {
    href: "/modules/scams",
    kind: "scam",
    tint: "var(--coral)",
    soft: "var(--coral-50)",
    title: "I think we've been scammed",
    body: "A fast triage: stop, capture, report — in this order.",
  },
  {
    href: "/conversations",
    kind: "talk",
    tint: "var(--cat-grooming)",
    soft: "var(--cat-grooming-soft)",
    title: "Start a safety conversation",
    body: "Conversation cards designed by youth workers.",
  },
  {
    href: "/privacy-guides",
    kind: "lock",
    tint: "var(--cat-privacy)",
    soft: "var(--cat-privacy-soft)",
    title: "Lock down privacy",
    body: "Step-by-step walkthroughs for the apps you use.",
  },
  {
    href: "/plan",
    kind: "plan",
    tint: "var(--teal)",
    soft: "var(--teal-50)",
    title: "Family Incident Plan",
    body: "A one-page plan, ready before you need it.",
  },
];

export default function HomePage() {
  return (
    <div style={{ padding: "20px 16px 32px", maxWidth: 1100, margin: "0 auto" }}>
      {/* Hero */}
      <CoralHero style={{ padding: "28px 24px" }}>
        <div className="md:grid md:grid-cols-[1.4fr_1fr] md:gap-10 md:items-center">
          <div>
            <div className="t-micro" style={{ opacity: 0.85, marginBottom: 12 }}>
              FOR PARENTS · FOR TEENS
            </div>
            <h1
              className="t-display-l md:!text-5xl"
              style={{
                color: "white", marginTop: 0, marginBottom: 12,
                lineHeight: 1.05, maxWidth: 460,
              }}
            >
              Stay one step ahead of online threats.
            </h1>
            <p
              style={{
                margin: 0, opacity: 0.92, fontSize: 15, lineHeight: 1.55, maxWidth: 440,
              }}
            >
              Train your gut with real Australian scenarios. Build a family incident plan in two minutes. No score, no shame.
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 20, flexWrap: "wrap" }}>
              <Link
                href="/simulate"
                className="btn"
                style={{ background: "white", color: "var(--coral-600)", fontWeight: 700, textDecoration: "none" }}
              >
                Try a simulation
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M5 3 L9 7 L5 11" />
                </svg>
              </Link>
              <Link
                href="/modules"
                className="btn"
                style={{
                  background: "rgba(255,255,255,0.18)", color: "white",
                  border: "1px solid rgba(255,255,255,0.3)", textDecoration: "none",
                }}
              >
                Browse modules
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            <SimPreview />
          </div>
        </div>
      </CoralHero>

      {/* Stat strip */}
      <div
        className="grid grid-cols-3 md:grid-cols-4"
        style={{ gap: 8, marginTop: 16 }}
      >
        <Stat value="Free" label="Every Aussie household" />
        <Stat value="11" label="Plain-English scenarios" />
        <Stat value="6" label="Modules" />
        <div className="hidden md:block">
          <Stat value="AU" label="Built around local services" />
        </div>
      </div>

      {/* If something just happened */}
      <h2 className="t-h2" style={{ marginTop: 32, marginBottom: 14 }}>
        If something just happened
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4" style={{ gap: 10 }}>
        {QUICK_ACTIONS.map((q) => (
          <Link
            key={q.href}
            href={q.href}
            className="card card-hover"
            style={{
              padding: 14, display: "flex", gap: 14, alignItems: "center",
              textDecoration: "none", color: "inherit",
            }}
          >
            <QuickIcon kind={q.kind} color={q.tint} soft={q.soft} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{q.title}</div>
              <div style={{ color: "var(--ink-3)", fontSize: 12, marginTop: 2 }}>{q.body}</div>
            </div>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--ink-3)" strokeWidth="2" strokeLinecap="round">
              <path d="M6 4 L10 8 L6 12" />
            </svg>
          </Link>
        ))}
      </div>

      {/* Modules */}
      <div
        style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "baseline", marginTop: 32, marginBottom: 14,
        }}
      >
        <h2 className="t-h2" style={{ margin: 0 }}>Modules</h2>
        <Link
          href="/modules"
          style={{ color: "var(--coral-600)", fontWeight: 600, fontSize: 14, textDecoration: "none" }}
        >
          See all 6 →
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: 12 }}>
        {MODULES.map((m) => (
          <ModuleCard key={m.id} m={m} />
        ))}
      </div>

      <p
        style={{
          fontSize: 11, color: "var(--ink-3)", marginTop: 32, textAlign: "center",
          lineHeight: 1.5,
        }}
      >
        Reviewed by the project team · Based on eSafety Commissioner published guidance.<br />
        Group 18 · 3821ICT WIL Project · Griffith University · Trimester 1 2026.
      </p>
    </div>
  );
}