export default function ChatBubble({ message }) {
  const isOutgoing = message.direction === "outgoing" || message.from === "you";
  const isSafe = message.tone === "safe";

  return (
    <div
      className="anim-slide-in"
      style={{
        display: "grid",
        gap: 4,
        justifyItems: isOutgoing ? "end" : "start",
      }}
    >
      <div
        style={{
          maxWidth: "88%",
          borderRadius: isOutgoing ? "18px 18px 6px 18px" : "18px 18px 18px 6px",
          background: isOutgoing ? (isSafe ? "var(--teal-50)" : "var(--coral-50)") : "white",
          border: isOutgoing
            ? `1px solid ${isSafe ? "var(--teal-100)" : "var(--coral-200)"}`
            : "1px solid var(--hairline)",
          boxShadow: "var(--sh-1)",
          padding: "12px 14px",
          color: "var(--ink-2)",
          fontSize: 14,
          lineHeight: 1.45,
        }}
      >
        {message.text}
      </div>
      {message.time && (
        <time
          className="mono"
          style={{
            color: "var(--ink-3)",
            fontSize: 10,
            marginLeft: isOutgoing ? 0 : 4,
            marginRight: isOutgoing ? 4 : 0,
          }}
        >
          {message.time}
        </time>
      )}
    </div>
  );
}
