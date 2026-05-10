"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/modules", label: "Modules" },
  { href: "/simulate", label: "Simulations" },
  { href: "/plan", label: "Family Plan" },
  { href: "/privacy-guides", label: "Privacy walkthroughs" },
  { href: "/conversations", label: "Conversation cards" },
  { href: "/about", label: "About & Resources" },
];

const AU_HELP = [
  { name: "Kids Helpline", phone: "1800 55 1800" },
  { name: "eSafety", phone: "esafety.gov.au" },
  { name: "Lifeline", phone: "13 11 14" },
  { name: "IDCARE", phone: "1800 595 160" },
];

export default function DesktopSidebar() {
  const pathname = usePathname();
  return (
    <aside
      className="hidden md:flex"
      style={{
        width: 260,
        background: "var(--bg-warm)",
        borderRight: "1px solid var(--hairline)",
        padding: "20px 16px",
        flexDirection: "column",
        gap: 24,
        position: "sticky",
        top: 0,
        height: "100vh",
        overflowY: "auto",
      }}
    >
      <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 8px", textDecoration: "none", color: "inherit" }}>
        <div
          style={{
            width: 36, height: 36, borderRadius: 8, background: "var(--ink)",
            display: "grid", placeItems: "center", flexShrink: 0,
          }}
          aria-hidden="true"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M16 6 a6 6 0 1 0 0 8 H10" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <div style={{ fontSize: 11, color: "var(--ink-3)", fontWeight: 600, letterSpacing: "0.04em" }}>
            GRIFFITH UNIVERSITY
          </div>
          <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em" }}>
            Cyber Safety Hub
          </div>
        </div>
      </Link>

      <nav aria-label="Sections" style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {NAV.map((n) => {
          const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
          return (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active ? "page" : undefined}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "10px 12px", borderRadius: 10, fontSize: 14,
                color: active ? "var(--coral-600)" : "var(--ink-2)",
                background: active ? "white" : "transparent",
                fontWeight: active ? 700 : 500,
                textDecoration: "none",
                boxShadow: active ? "var(--sh-1)" : "none",
              }}
            >
              {active && <span style={{ width: 4, height: 16, background: "var(--coral)", borderRadius: 2 }} />}
              <span>{n.label}</span>
            </Link>
          );
        })}
      </nav>

      <div>
        <div className="t-micro" style={{ color: "var(--ink-3)", marginBottom: 10, padding: "0 12px" }}>
          AUSTRALIAN HELP
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {AU_HELP.map((s) => (
            <div
              key={s.name}
              style={{
                padding: "8px 12px", borderRadius: 10,
                background: "white", border: "1px solid var(--hairline)",
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 600 }}>{s.name}</div>
              <div className="mono" style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 2 }}>
                {s.phone}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          marginTop: "auto",
          fontSize: 11,
          color: "var(--ink-3)",
          padding: "0 12px",
          lineHeight: 1.5,
        }}
      >
        Group 18 · Bachelor of IT · Trimester 1, 2026.<br />
        Reviewed by the project team. Based on eSafety Commissioner guidance.
      </div>
    </aside>
  );
}