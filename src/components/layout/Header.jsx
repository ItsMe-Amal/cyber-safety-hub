import Link from "next/link";

export default function Header() {
  return (
    <header
      className="md:hidden sticky top-0 z-30 flex items-center justify-between"
      style={{
        height: 56,
        padding: "0 16px",
        background: "rgba(250,250,252,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--hairline)",
      }}
    >
      <Link
        href="/"
        aria-label="Cyber Safety Hub home"
        style={{ display: "inline-flex", alignItems: "center", gap: 10 }}
      >
        <div
          style={{
            width: 32, height: 32, borderRadius: 8, background: "var(--ink)",
            display: "grid", placeItems: "center",
          }}
          aria-hidden="true"
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
            <path d="M16 6 a6 6 0 1 0 0 8 H10" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em" }}>
          Cyber Safety Hub
        </div>
      </Link>
      <span
        className="pill pill-coral"
        style={{ fontSize: 10, border: "1px solid var(--coral-200)" }}
      >
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--coral)" }} />
        Prototype
      </span>
    </header>
  );
}