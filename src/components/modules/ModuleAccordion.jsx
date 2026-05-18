"use client";

import { useState } from "react";

export default function ModuleAccordion({ topics, accent = "var(--coral)" }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="card" style={{ overflow: "hidden" }}>
      {topics.map((topic, index) => {
        const isOpen = openIndex === index;
        const panelId = `module-topic-panel-${index}`;
        const buttonId = `module-topic-button-${index}`;

        return (
          <article
            key={topic.title}
            style={{ borderTop: index === 0 ? "none" : "1px solid var(--hairline)" }}
          >
            <h3 style={{ margin: 0 }}>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  justifyContent: "space-between",
                  border: "none",
                  background: "transparent",
                  color: "var(--ink)",
                  cursor: "pointer",
                  padding: "15px 16px",
                  font: "inherit",
                  textAlign: "left",
                }}
              >
                <span style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
                  <span className="mono" style={{ fontSize: 12, color: "var(--ink-3)", minWidth: 22 }}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>{topic.title}</span>
                </span>
                <span
                  aria-hidden="true"
                  style={{ color: accent, transform: isOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform .15s ease" }}
                >
                  ›
                </span>
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="anim-slide-in"
                style={{ padding: "0 16px 16px 50px" }}
              >
                <p className="t-small" style={{ color: "var(--ink-2)", margin: 0, maxWidth: 620 }}>
                  {topic.body}
                </p>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
