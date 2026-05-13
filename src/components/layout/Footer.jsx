export default function Footer() {
  return (
    <footer
      className="md:hidden"
      style={{
        padding: "20px 16px 100px",
        borderTop: "1px solid var(--hairline)",
        background: "var(--bg-warm)",
      }}
    >
      <p
        style={{
          fontSize: 11,
          color: "var(--ink-3)",
          textAlign: "center",
          lineHeight: 1.5,
          margin: 0,
        }}
      >
        Reviewed by the project team · Based on eSafety Commissioner guidance.<br />
        Group 18 · 3821ICT WIL Project · Griffith University · Trimester 1 2026.<br />
        This site collects no data — everything runs in your browser.
      </p>
    </footer>
  );
}