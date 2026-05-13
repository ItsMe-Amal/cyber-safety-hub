export default function ResourceCard({ resource }) {
  const isPhone = resource.type === "phone";

  return (
    <article className="card card-hover" style={{ overflow: "hidden" }}>
      <a
        href={resource.href}
        target={isPhone ? undefined : "_blank"}
        rel={isPhone ? undefined : "noreferrer"}
        style={{
          minHeight: 94,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
          padding: "18px 20px",
          color: "inherit",
          textDecoration: "none",
        }}
        aria-label={`${resource.name}: ${resource.action}`}
      >
        <span style={{ minWidth: 0 }}>
          <span className="t-h3" style={{ display: "block", marginBottom: 3 }}>
            {resource.name}
          </span>
          <span className="t-small" style={{ color: "var(--ink-3)", display: "block" }}>
            {resource.detail}
          </span>
        </span>
        <span
          className={isPhone ? "mono" : undefined}
          style={{
            color: "var(--coral-600)",
            fontSize: 14,
            fontWeight: 700,
            whiteSpace: "nowrap",
          }}
        >
          {resource.action}
        </span>
      </a>
    </article>
  );
}
