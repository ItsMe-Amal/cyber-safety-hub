"use client";
import { Home, BookOpen, MessageCircle, FileText } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/modules", label: "Learn", icon: BookOpen },
  { href: "/simulate", label: "Practice", icon: MessageCircle },
  { href: "/plan", label: "Plan", icon: FileText },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-40"
    >
      <ul className="flex items-center justify-around max-w-6xl mx-auto">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center gap-1 py-2.5 text-xs font-semibold transition-colors ${
                  active ? "text-teal" : "text-gray-600 hover:text-teal-dark"
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}