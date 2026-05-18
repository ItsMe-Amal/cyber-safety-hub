import ModuleFilterList from "@/components/modules/ModuleFilterList";

export const metadata = {
  title: "Modules - Cyber Safety Hub",
  description: "Six plain-English learning modules for Australian families: scams, grooming, sextortion, privacy, device protection, and antivirus.",
};

export default function ModulesPage() {
  return (
    <div style={{ padding: "22px 16px 34px", maxWidth: 1100, margin: "0 auto" }}>
      <header style={{ maxWidth: 680 }}>
        <div className="t-micro" style={{ color: "var(--ink-3)", marginBottom: 8 }}>
          Cyber Safety Hub
        </div>
        <h1 className="t-h1 md:!text-4xl" style={{ margin: 0 }}>
          Six things to know.
        </h1>
        <p className="t-body" style={{ color: "var(--ink-2)", margin: "8px 0 0" }}>
          10-15 minutes each. Built around what is actually happening to Aussie families this year.
        </p>
      </header>

      <ModuleFilterList />
    </div>
  );
}
