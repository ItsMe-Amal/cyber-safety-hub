import { SUPPORT_SERVICES } from "@/data/scenarios";

export default function SupportPanel() {
  return (
    <section className="card" aria-labelledby="support-heading" style={{ padding: 16 }}>
      <div className="t-micro" style={{ color: "var(--teal-700)", marginBottom: 6 }}>
        If you need someone now
      </div>
      <h2 id="support-heading" className="t-h3" style={{ margin: 0 }}>
        People who can help - Australia
      </h2>
      <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
        {SUPPORT_SERVICES.map((service) => (
          <a
            key={service.name}
            href={service.url}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: 10,
              paddingTop: 10,
              borderTop: "1px solid var(--hairline)",
              color: "var(--ink)",
              textDecoration: "none",
            }}
          >
            <span>
              <span style={{ display: "block", fontSize: 13, fontWeight: 800 }}>{service.name}</span>
              <span className="t-small" style={{ display: "block", color: "var(--ink-3)", fontSize: 11 }}>
                {service.detail}
              </span>
            </span>
            <span className="mono" style={{ fontSize: 12, color: "var(--coral-600)", fontWeight: 700 }}>
              {service.contact}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
