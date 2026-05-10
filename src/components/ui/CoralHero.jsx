export default function CoralHero({ children, style = {}, decor = true }) {
  return (
    <div
      style={{
        position: "relative", overflow: "hidden",
        background: "var(--hero-gradient)", color: "white",
        borderRadius: 24, padding: 24, boxShadow: "var(--sh-coral)",
        ...style,
      }}
    >
      {decor && (
        <>
          <div style={{ position: "absolute", right: -40, top: -40, width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.10)" }} />
          <div style={{ position: "absolute", right: 40, bottom: -50, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
          <div style={{ position: "absolute", left: 100, top: 80, width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.12)" }} />
        </>
      )}
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  );
}