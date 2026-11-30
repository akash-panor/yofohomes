export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 80 88" fill="none" aria-hidden="true">
      <path
        d="M16 30 L40 10 L64 30 V68 C64 72.4 60.4 76 56 76 H24 C19.6 76 16 72.4 16 68 Z"
        stroke="var(--gold)"
        strokeWidth="2.4"
      />
      <path
        d="M24 36 V62 M24 42 H34 M24 50 H32 M40 18 V54 M29 29 L40 18 L51 29 M56 36 V62 M56 42 H65 M56 50 H63"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="40" cy="63" r="6" stroke="var(--gold)" strokeWidth="2" />
      <circle cx="40" cy="63" r="1.8" fill="var(--gold)" />
    </svg>
  );
}
