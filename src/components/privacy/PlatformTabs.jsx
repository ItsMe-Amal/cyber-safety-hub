import Link from "next/link";
import { PRIVACY_GUIDES } from "@/data/privacyGuides";

export default function PlatformTabs({ activeSlug = "instagram" }) {
  return (
    <nav aria-label="Privacy platform guides" className="flex gap-2 overflow-x-auto pb-1">
      {PRIVACY_GUIDES.map((guide) => {
        const active = guide.slug === activeSlug;
        return (
          <Link
            key={guide.slug}
            href={`/privacy-guides/${guide.slug}`}
            aria-current={active ? "page" : undefined}
            className={active ? "pill pill-dark" : "pill pill-outline"}
            style={{ textDecoration: "none", whiteSpace: "nowrap" }}
          >
            {guide.tabLabel}
          </Link>
        );
      })}
    </nav>
  );
}
