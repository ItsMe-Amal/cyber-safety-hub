import Link from "next/link";
import InfoPanel from "@/components/about/InfoPanel";
import ResourceCard from "@/components/about/ResourceCard";
import {
  ABOUT_NOTICE,
  ABOUT_PAGE,
  APPROACH_POINTS,
  AUSTRALIAN_RESOURCES,
  WHAT_THIS_IS_NOT,
} from "@/data/resources";

export const metadata = {
  title: "About & Resources — Cyber Safety Hub",
  description:
    "About Cyber Safety Hub and Australian online safety resources for families.",
};

export default function AboutPage() {
  return (
    <div style={{ padding: "18px 16px 110px", maxWidth: 1100, margin: "0 auto" }}>
      <div
        className="md:hidden"
        style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}
      >
        <Link
          href="/"
          aria-label="Back to home"
          style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            border: "1px solid var(--hairline)",
            background: "var(--surface)",
            display: "grid",
            placeItems: "center",
            color: "var(--ink)",
            textDecoration: "none",
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 3 L5 8 L10 13" />
          </svg>
        </Link>
        <span style={{ fontSize: 14, fontWeight: 700 }}>About & Resources</span>
      </div>

      <section aria-labelledby="about-heading" style={{ maxWidth: 820 }}>
        <div className="t-micro" style={{ color: "var(--ink-3)", marginBottom: 8 }}>
          {ABOUT_PAGE.eyebrow}
        </div>
        <h1
          id="about-heading"
          className="t-display-l md:!text-5xl"
          style={{ margin: "0 0 14px", maxWidth: 680 }}
        >
          {ABOUT_PAGE.title}
        </h1>
        <p className="t-body" style={{ margin: 0, color: "var(--ink-2)", maxWidth: 770 }}>
          {ABOUT_PAGE.body}
        </p>
      </section>

      <div
        className="grid grid-cols-1 lg:grid-cols-2"
        style={{ gap: 16, marginTop: 32, alignItems: "stretch" }}
      >
        <InfoPanel title="OUR APPROACH" points={APPROACH_POINTS} />
        <InfoPanel title="WHAT THIS IS NOT" points={WHAT_THIS_IS_NOT} variant="dark" />
      </div>

      <section aria-labelledby="people-help-heading" style={{ marginTop: 34 }}>
        <h2 id="people-help-heading" className="t-h2" style={{ margin: "0 0 16px" }}>
          People who can help
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 12 }}>
          {AUSTRALIAN_RESOURCES.map((resource) => (
            <ResourceCard key={resource.name} resource={resource} />
          ))}
        </div>
      </section>

      <aside
        className="t-small"
        aria-label="Important safety note"
        style={{
          marginTop: 24,
          padding: "14px 16px",
          borderRadius: "var(--r-md)",
          background: "var(--coral-50)",
          border: "1px solid var(--coral-100)",
          color: "var(--ink-2)",
        }}
      >
        {ABOUT_NOTICE}
      </aside>
    </div>
  );
}
