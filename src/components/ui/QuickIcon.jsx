const GLYPHS = {
  scam: (color) => (
    <>
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" fill="none" />
      <path d="M8 12 L11 15 L16 9" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  talk: (color) => (
    <>
      <rect x="3" y="5" width="14" height="11" rx="3" stroke={color} strokeWidth="2" fill="none" />
      <path d="M7 19 L10 16" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <circle cx="8" cy="10" r="1" fill={color} />
      <circle cx="12" cy="10" r="1" fill={color} />
    </>
  ),
  lock: (color) => (
    <>
      <rect x="5" y="10" width="14" height="11" rx="2.5" stroke={color} strokeWidth="2" fill="none" />
      <path d="M8 10 V7 a4 4 0 0 1 8 0 V10" stroke={color} strokeWidth="2" fill="none" />
    </>
  ),
  plan: (color) => (
    <>
      <path d="M5 4 H17 a2 2 0 0 1 2 2 V20 L12 17 L5 20 Z" stroke={color} strokeWidth="2" fill="none" strokeLinejoin="round" />
      <path d="M9 10 H15 M9 13 H13" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </>
  ),
};

export default function QuickIcon({ kind, color, soft }) {
  const draw = GLYPHS[kind];
  return (
    <div
      style={{
        width: 44, height: 44, borderRadius: 12,
        background: soft, display: "grid", placeItems: "center", flexShrink: 0,
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        {draw && draw(color)}
      </svg>
    </div>
  );
}