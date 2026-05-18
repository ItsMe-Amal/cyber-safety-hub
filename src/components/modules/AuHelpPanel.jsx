import { AU_HELP_SERVICES } from "@/data/support";

export default function AuHelpPanel({ compact = false }) {
  const services = compact ? AU_HELP_SERVICES.slice(0, 3) : AU_HELP_SERVICES;

  return (
    <aside className="card" aria-labelledby="au-help-heading" style={{ padding: 16 }}>
      <div className="t-micro" style={{ color: "var(--teal-700)", marginBottom: 6 }}>
        If you need someone now
      </div>
      <h2 id="au-help-heading" className="t-h3" style={{ margin: 0 }}>
        People who can help - Australia
      </h2>
      <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
        {services.map((service) => (
          <a
            key={service.name}
            href={service.href}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: 8,
              alignItems: "center",
              textDecoration: "none",
              color: "inherit",
              borderTop: "1px solid var(--hairline)",
              paddingTop: 10,
            }}
          >
            <span>
              <span style={{ display: "block", fontSize: 13, fontWeight: 700 }}>{service.name}</span>
              <span style={{ display: "block", fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>
                {service.detail}
              </span>
            </span>
            <span className="mono" style={{ fontSize: 12, color: "var(--coral-600)", textAlign: "right" }}>
              {service.contact}
            </span>
          </a>
        ))}
      </div>
    </aside>
  );
}
