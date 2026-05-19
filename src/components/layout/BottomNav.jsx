"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  {
    href: "/",
    label: "Home",
    ariaLabel: "Home",
    icon: <path d="M4 11 L12 4 L20 11 V20 a1 1 0 0 1-1 1 H15 V14 H9 V21 H5 a1 1 0 0 1-1-1 Z" />,
  },
  {
    href: "/modules",
    label: "Modules",
    ariaLabel: "Learning modules",
    icon: (
      <>
        <rect x="4" y="4" width="7" height="7" rx="1.5" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" />
        <rect x="13" y="13" width="7" height="7" rx="1.5" />
      </>
    ),
  },
  {
    href: "/simulate",
    label: "Simulate",
    ariaLabel: "Threat simulations",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M10 9 L15 12 L10 15 Z" fill="white" />
      </>
    ),
  },
  {
    href: "/plan",
    label: "Plan",
    ariaLabel: "Family incident plan",
    icon: (
      <>
        <path d="M6 3 H15 L19 7 V21 H5 V4 a1 1 0 0 1 1 -1 Z" />
        <path d="M9 12 H15 M9 16 H13" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  {
    href: "/privacy-guides",
    label: "Privacy",
    ariaLabel: "Privacy walkthroughs",
    icon: (
      <>
        <path d="M7 10 V8 a5 5 0 0 1 10 0 v2" />
        <rect x="5" y="10" width="14" height="10" rx="2" />
      </>
    ),
  },
  {
    href: "/conversations",
    label: "Cards",
    ariaLabel: "Conversation cards",
    icon: (
      <>
        <rect x="4" y="6" width="16" height="12" rx="3" />
        <path d="M8 10 H16 M8 14 H13" />
      </>
    ),
  },
  {
    href: "/about",
    label: "About",
    ariaLabel: "About and resources",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 10 V16 M12 7.5 V7.6" />
      </>
    ),
  },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="md:hidden fixed left-0 right-0 bottom-0 z-30"
      style={{
        minHeight: 78,
        background: "rgba(255,255,255,0.94)",
        backdropFilter: "blur(14px)",
        borderTop: "1px solid var(--hairline)",
        padding: "8px 4px calc(8px + env(safe-area-inset-bottom))",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
          alignItems: "start",
          gap: 2,
        }}
      >
        {NAV_ITEMS.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              aria-label={item.ariaLabel}
              style={{
                minHeight: 58,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 3,
                color: active ? "var(--coral)" : "var(--ink-3)",
                position: "relative",
                textDecoration: "none",
                padding: "4px 2px",
                borderRadius: 12,
              }}
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill={active ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth={active ? 0 : 1.8}
                strokeLinejoin="round"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {item.icon}
              </svg>
              <span
                style={{
                  fontSize: 10,
                  lineHeight: 1,
                  fontWeight: active ? 700 : 500,
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </span>
              {active && (
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    bottom: -5,
                    width: 24,
                    height: 3,
                    borderRadius: 2,
                    background: "var(--coral)",
                  }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
