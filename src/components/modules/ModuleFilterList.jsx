"use client";

import { useMemo, useState } from "react";
import ModuleCard from "@/components/ui/ModuleCard";
import { MODULE_FILTERS, MODULES } from "@/data/modules";

export default function ModuleFilterList() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleModules = useMemo(() => {
    if (activeFilter === "all") return MODULES;
    return MODULES.filter((module) => module.filters.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section aria-labelledby="modules-list-heading" style={{ marginTop: 22 }}>
      <h2 id="modules-list-heading" className="sr-only">
        Learning modules
      </h2>

      <div
        role="group"
        aria-label="Filter learning modules"
        className="flex gap-2 overflow-x-auto pb-2"
        style={{ scrollbarWidth: "thin" }}
      >
        {MODULE_FILTERS.map((filter) => {
          const active = filter.id === activeFilter;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveFilter(filter.id)}
              className={`pill ${active ? "pill-dark" : "pill-outline"}`}
              style={{ border: active ? "1px solid var(--ink)" : "1px solid var(--hairline)", cursor: "pointer", fontFamily: "inherit" }}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-2"
        style={{ gap: 14, marginTop: 12 }}
        aria-live="polite"
      >
        {visibleModules.map((module) => (
          <ModuleCard key={module.id} m={module} />
        ))}
      </div>
    </section>
  );
}
