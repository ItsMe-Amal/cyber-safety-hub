"use client";

import { useMemo, useState } from "react";

export default function ModuleChecklist({ items, accent = "var(--teal)" }) {
  const [checked, setChecked] = useState([]);
  const completed = checked.length;

  const progressLabel = useMemo(() => `${completed} of ${items.length} complete`, [completed, items.length]);

  function toggle(item) {
    setChecked((current) =>
      current.includes(item) ? current.filter((value) => value !== item) : [...current, item]
    );
  }

  return (
    <section className="card" aria-labelledby="module-checklist-heading" style={{ padding: 16 }}>
      <div className="t-micro" style={{ color: accent, marginBottom: 6 }}>
        Family checklist
      </div>
      <h2 id="module-checklist-heading" className="t-h3" style={{ margin: 0 }}>
        Before you move on
      </h2>
      <p className="t-small" style={{ color: "var(--ink-3)", margin: "6px 0 14px" }} aria-live="polite">
        {progressLabel}
      </p>
      <div style={{ display: "grid", gap: 10 }}>
        {items.map((item, index) => {
          const id = `checklist-${index}`;
          const isChecked = checked.includes(item);
          return (
            <label
              key={item}
              htmlFor={id}
              className="t-small"
              style={{
                display: "grid",
                gridTemplateColumns: "20px 1fr",
                gap: 10,
                alignItems: "start",
                color: "var(--ink-2)",
                cursor: "pointer",
              }}
            >
              <input
                id={id}
                type="checkbox"
                checked={isChecked}
                onChange={() => toggle(item)}
                style={{ accentColor: accent, marginTop: 2 }}
              />
              <span style={{ textDecoration: isChecked ? "line-through" : "none" }}>{item}</span>
            </label>
          );
        })}
      </div>
    </section>
  );
}
