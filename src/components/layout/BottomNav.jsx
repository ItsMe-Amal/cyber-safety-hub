"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: <path d="M4 11 L12 4 L20 11 V20 a1 1 0 0 1-1 1 H15 V14 H9 V21 H5 a1 1 0 0 1-1-1 Z" /> },
  { href: "/modules", label: "Modules", icon: <><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></> },
  { href: "/simulate", label: "Simulate", icon: <><circle cx="12" cy="12" r="8"/><path d="M10 9 L15 12 L10 15 Z" fill="white"/></> },
  { href: "/plan", label: "Plan", icon: <><path d="M6 3 H15 L19 7 V21 H5 V4 a1 1 0 0 1 1 -1 Z"/><path d="M9 12 H15 M9 16 H13" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/></> },
];

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Primary"
      className="md:hidden fixed left-0 right-0 bottom-0 grid grid-cols-4 z-30"
      style={{
        height: 76,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(14px)",
        borderTop: "1px solid var(--hairline)",
        alignItems: "flex-start",
        paddingTop: 8,
      }}
    >
      {NAV_ITEMS.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            aria-label={item.label}
            style={{
              display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
              color: active ? "var(--coral)" : "var(--ink-3)",
              position: "relative", textDecoration: "none", padding: 4,
            }}
          >
            <svg
              width="22" height="22" viewBox="0 0 24 24"
              fill={active ? "currentColor" : "none"} stroke="currentColor"
              strokeWidth={active ? 0 : 1.8} strokeLinejoin="round" aria-hidden="true"
            >
              {item.icon}
            </svg>
            <span style={{ fontSize: 11, fontWeight: active ? 700 : 500 }}>{item.label}</span>
            {active && (
              <span
                style={{
                  position: "absolute", bottom: -8, width: 28, height: 3,
                  borderRadius: 2, background: "var(--coral)",
                }}
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}