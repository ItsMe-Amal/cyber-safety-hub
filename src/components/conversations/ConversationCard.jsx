import { CONVERSATION_CARDS, getConversationCategory } from "@/data/conversationCards";

export default function ConversationCard({ card, featured = false, saved = false, style = {} }) {
  const category = getConversationCategory(card.category);
  const total = CONVERSATION_CARDS.length;

  return (
    <article
      className="card anim-slide-in"
      aria-label={`${category.label} conversation card ${card.number} of ${total}`}
      style={{
        position: "relative",
        minHeight: featured ? 360 : 300,
        padding: featured ? 26 : 22,
        borderRadius: 24,
        background: category.soft,
        borderColor: "rgba(15,23,42,0.06)",
        boxShadow: featured ? "var(--sh-3)" : "var(--sh-2)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        ...style,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: -34,
          top: -34,
          width: 110,
          height: 110,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.42)",
        }}
      />

      <div style={{ position: "relative", display: "flex", justifyContent: "space-between", gap: 12 }}>
        <span
          className="pill"
          style={{
            background: category.color,
            color: "white",
            boxShadow: "var(--sh-1)",
          }}
        >
          {category.label}
        </span>
        {saved && (
          <span
            className="pill pill-teal"
            style={{
              transform: "rotate(8deg)",
              border: "1px solid var(--teal-100)",
              background: "rgba(236,253,248,0.9)",
            }}
          >
            Saved
          </span>
        )}
      </div>

      <div style={{ position: "relative", marginTop: 38 }}>
        <p
          style={{
            margin: 0,
            color: "var(--ink)",
            fontSize: featured ? 29 : 24,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
            fontWeight: 800,
          }}
        >
          {card.prompt}
        </p>
      </div>

      <div style={{ position: "relative", marginTop: 34 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
          <span className="mono" style={{ fontSize: 12, color: "var(--ink-3)", fontWeight: 600 }}>
            {String(card.number).padStart(2, "0")} / {total}
          </span>
          <span className="t-micro" style={{ color: category.color }}>
            {card.audience}
          </span>
        </div>
        {featured && (
          <p style={{ margin: "14px 0 0", color: "var(--ink-2)", fontSize: 13, lineHeight: 1.5 }}>
            {card.nudge}
          </p>
        )}
      </div>
    </article>
  );
}
