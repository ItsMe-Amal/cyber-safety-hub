export default function TypingDots() {
  return (
    <div
      aria-label="Typing indicator"
      style={{
        display: "inline-flex",
        gap: 4,
        alignItems: "center",
        padding: "9px 12px",
        borderRadius: 999,
        background: "white",
        border: "1px solid var(--hairline)",
        width: "fit-content",
      }}
    >
      {[0, 1, 2].map((dot) => (
        <span
          key={dot}
          aria-hidden="true"
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "var(--ink-3)",
            animation: "csh-typing 1.1s ease-in-out infinite",
            animationDelay: `${dot * 0.16}s`,
          }}
        />
      ))}
    </div>
  );
}
