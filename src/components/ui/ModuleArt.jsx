const COLORS = {
  scams: ["#E11D74", "#FCE7F0", "#F9A8C7"],
  grooming: ["#D97706", "#FEF3E2", "#FDBA74"],
  sextortion: ["#7C3AED", "#EFE7FE", "#C4B5FD"],
  privacy: ["#0284C7", "#E0F2FE", "#7DD3FC"],
  device: ["#059669", "#D5F5E6", "#86EFAC"],
  antivirus: ["#6366F1", "#E5E7FF", "#A5B4FC"],
};

export default function ModuleArt({ cat, size = 72 }) {
  const palette = COLORS[cat] ?? ["#0F172A", "#E5E7EE", "#94A3B8"];
  const [main, soft, mid] = palette;
  const variants = {
    scams: (
      <g>
        <rect x="8" y="22" width="50" height="34" rx="8" fill={soft} />
        <rect x="14" y="28" width="22" height="3" rx="1.5" fill={mid} />
        <rect x="14" y="34" width="32" height="3" rx="1.5" fill={mid} opacity=".6" />
        <circle cx="64" cy="20" r="14" fill={main} />
        <rect x="62" y="14" width="4" height="8" rx="1" fill="white" />
        <circle cx="64" cy="26" r="1.6" fill="white" />
      </g>
    ),
    grooming: (
      <g>
        <circle cx="24" cy="40" r="18" fill={soft} />
        <circle cx="52" cy="28" r="14" fill={main} />
        <circle cx="24" cy="40" r="6" fill={mid} />
        <path d="M30 38 Q42 34 46 26" stroke={main} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeDasharray="2 4" />
      </g>
    ),
    sextortion: (
      <g>
        <rect x="12" y="14" width="34" height="46" rx="6" fill={soft} />
        <rect x="18" y="22" width="22" height="3" rx="1.5" fill={mid} />
        <rect x="18" y="30" width="14" height="3" rx="1.5" fill={mid} opacity=".6" />
        <circle cx="58" cy="50" r="14" fill={main} />
        <rect x="54" y="46" width="8" height="6" rx="1.5" fill="white" />
        <path d="M56 46 V42 a2 2 0 0 1 4 0 V46" stroke="white" strokeWidth="1.5" fill="none" />
      </g>
    ),
    privacy: (
      <g>
        <circle cx="36" cy="36" r="24" fill={soft} />
        <circle cx="36" cy="36" r="14" fill={main} />
        <circle cx="36" cy="36" r="6" fill="white" />
        <circle cx="36" cy="36" r="2.5" fill={main} />
      </g>
    ),
    device: (
      <g>
        <rect x="22" y="10" width="28" height="50" rx="6" fill={main} />
        <rect x="26" y="16" width="20" height="32" rx="2" fill={soft} />
        <circle cx="36" cy="54" r="2" fill={soft} />
        <rect x="30" y="22" width="12" height="2" rx="1" fill={mid} />
        <rect x="30" y="28" width="8" height="2" rx="1" fill={mid} opacity=".6" />
      </g>
    ),
    antivirus: (
      <g>
        <path d="M36 8 L58 18 V36 C58 48 48 58 36 64 C24 58 14 48 14 36 V18 Z" fill={soft} />
        <path d="M36 16 L50 22 V36 C50 44 44 52 36 56 C28 52 22 44 22 36 V22 Z" fill={main} />
        <path d="M28 36 L34 42 L46 28" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    ),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" aria-hidden="true">
      {variants[cat] ?? null}
    </svg>
  );
}