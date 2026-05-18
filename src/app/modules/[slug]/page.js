import Link from "next/link";
import { notFound } from "next/navigation";
import ModuleArt from "@/components/ui/ModuleArt";
import ModuleAccordion from "@/components/modules/ModuleAccordion";
import ModuleVideo from "@/components/modules/ModuleVideo";
import ModuleChecklist from "@/components/modules/ModuleChecklist";
import AuHelpPanel from "@/components/modules/AuHelpPanel";
import { getAllModuleSlugs, getModule } from "@/data/modules";

export function generateStaticParams() {
  return getAllModuleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const moduleData = getModule(slug);
  if (!moduleData) return {};

  return {
    title: `${moduleData.title} - Cyber Safety Hub`,
    description: moduleData.description,
  };
}

function HeroCard({ moduleData }) {
  return (
    <section className="card" aria-labelledby="module-title" style={{ overflow: "hidden" }}>
      <div style={{ height: 7, background: moduleData.color }} />
      <div className="md:grid md:grid-cols-[1fr_240px] md:items-center" style={{ gap: 22, padding: 22 }}>
        <div>
          <div className="t-micro" style={{ color: moduleData.color, marginBottom: 10 }}>
            Module {moduleData.number} · {moduleData.categoryLabel}
          </div>
          <h1 id="module-title" className="t-h1 md:!text-4xl" style={{ margin: 0, maxWidth: 560 }}>
            {moduleData.title}
          </h1>
          <p className="t-body" style={{ color: "var(--ink-2)", margin: "10px 0 0", maxWidth: 620 }}>
            {moduleData.description}
          </p>
          <p className="t-small" style={{ color: "var(--ink-3)", margin: "8px 0 0", maxWidth: 620 }}>
            Plain-English, with a real example you can practice on.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
            <span className="pill pill-coral">{moduleData.minutes} min</span>
            <span className="pill pill-outline">{moduleData.lessons} topics</span>
            <span className="pill pill-outline">{moduleData.level}</span>
            <span className="pill pill-teal">Video included</span>
          </div>
        </div>

        <div
          className="hidden md:grid"
          style={{
            minHeight: 170,
            placeItems: "center",
            borderRadius: 18,
            background: moduleData.soft,
            overflow: "hidden",
            position: "relative",
          }}
          aria-hidden="true"
        >
          <div style={{ position: "absolute", right: -32, top: -32, width: 94, height: 94, borderRadius: "50%", background: moduleData.color, opacity: 0.18 }} />
          <ModuleArt cat={moduleData.cat} size={120} />
        </div>
      </div>
    </section>
  );
}

function PairedSimulationCard({ moduleData }) {
  if (!moduleData.relatedSimulation) return null;

  return (
    <section
      className="card"
      aria-labelledby="paired-simulation-heading"
      style={{ padding: 18, background: "var(--ink)", color: "white", borderColor: "rgba(255,255,255,0.08)" }}
    >
      <div className="t-micro" style={{ color: "var(--coral-200)", marginBottom: 8 }}>
        Paired simulation
      </div>
      <h2 id="paired-simulation-heading" className="t-h3" style={{ margin: 0 }}>
        {moduleData.simulationTitle}
      </h2>
      <p className="t-small" style={{ opacity: 0.78, margin: "8px 0 16px" }}>
        {moduleData.simulationSummary}
      </p>
      <Link href="/simulate" className="btn btn-primary" style={{ width: "100%", justifyContent: "center", textDecoration: "none" }}>
        Run scenario →
      </Link>
    </section>
  );
}

function ResourcesCard({ moduleData }) {
  return (
    <section className="card" aria-labelledby="module-resources-heading" style={{ padding: 16 }}>
      <div className="t-micro" style={{ color: moduleData.color, marginBottom: 6 }}>
        Useful links
      </div>
      <h2 id="module-resources-heading" className="t-h3" style={{ margin: 0 }}>
        Keep learning
      </h2>
      <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
        {moduleData.resources.map((resource) => (
          <a
            key={resource.name}
            href={resource.url}
            target="_blank"
            rel="noreferrer"
            className="t-small"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              color: "var(--ink)",
              textDecoration: "none",
              paddingTop: 10,
              borderTop: "1px solid var(--hairline)",
              fontWeight: 700,
            }}
          >
            <span>{resource.name}</span>
            <span aria-hidden="true" style={{ color: moduleData.color }}>↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default async function ModuleDetailPage({ params }) {
  const { slug } = await params;
  const moduleData = getModule(slug);
  if (!moduleData) notFound();

  return (
    <div style={{ padding: "14px 16px 36px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ marginBottom: 14 }}>
        <Link href="/modules" className="t-small" style={{ color: "var(--ink-2)", textDecoration: "none", fontWeight: 700 }}>
          ← Modules
        </Link>
      </div>

      <HeroCard moduleData={moduleData} />

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px]" style={{ gap: 18, marginTop: 20, alignItems: "start" }}>
        <div style={{ display: "grid", gap: 18 }}>
          <section aria-label="Module topics">
            <ModuleAccordion topics={moduleData.topics} accent={moduleData.color} />
          </section>

          <ModuleVideo video={moduleData.video} accent={moduleData.color} />

          <section className="card" aria-labelledby="module-key-heading" style={{ padding: 18, background: moduleData.soft }}>
            <div className="t-micro" style={{ color: moduleData.color, marginBottom: 6 }}>
              Key family takeaway
            </div>
            <h2 id="module-key-heading" className="t-h3" style={{ margin: 0 }}>
              One thing to remember
            </h2>
            <p className="t-body" style={{ color: "var(--ink-2)", margin: "8px 0 0" }}>
              {moduleData.keyTakeaway}
            </p>
          </section>
        </div>

        <div className="lg:sticky lg:top-6" style={{ display: "grid", gap: 14 }}>
          <PairedSimulationCard moduleData={moduleData} />
          <ModuleChecklist items={moduleData.checklist} accent={moduleData.color} />
          <ResourcesCard moduleData={moduleData} />
          <AuHelpPanel compact={!moduleData.needsSupportLinks} />
        </div>
      </div>
    </div>
  );
}
