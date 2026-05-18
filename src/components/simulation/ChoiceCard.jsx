export default function ChoiceCard({ choice, onChoose }) {
  const isSafe = choice.tag.toLowerCase() === "safe";

  return (
    <button
      type="button"
      onClick={() => onChoose(choice)}
      className="card-hover"
      style={{
        width: "100%",
        border: "1px solid var(--hairline)",
        borderRadius: 14,
        background: "white",
        padding: "12px 14px",
        textAlign: "left",
        display: "grid",
        gridTemplateColumns: "1fr auto",
        gap: 10,
        cursor: "pointer",
        fontFamily: "inherit",
      }}
      aria-label={`${choice.label} ${choice.tag}`}
    >
      <span>
        <span style={{ display: "block", fontSize: 14, fontWeight: 800, color: "var(--ink)" }}>
          {choice.label}
        </span>
        <span className="t-small" style={{ display: "block", color: "var(--ink-3)", marginTop: 3 }}>
          {choice.helper}
        </span>
      </span>
      <span
        className={isSafe ? "pill pill-teal" : "pill pill-coral"}
        style={{ alignSelf: "start", fontSize: 10, padding: "4px 8px" }}
      >
        {choice.tag}
      </span>
    </button>
  );
}
