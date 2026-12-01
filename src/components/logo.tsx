const GOLD = "#C8A563";

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={Math.round(size * (136 / 120))}
      viewBox="0 0 120 136"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 41.5 L60 4.5 L115 41.5 V120.5 Q115 131.5 104 131.5 H16 Q5 131.5 5 120.5 Z"
        stroke={GOLD}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M20 48.5 L54 26.5 M66 26.5 L100 48.5 M16 123 H104"
        stroke="currentColor"
        strokeOpacity={0.55}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M60 14.5 V65.5 L37 97.5 M60 65.5 L83 97.5 M27 49.5 V117.5 M27 66.5 H46 M27 83.5 H46 M93 49.5 V117.5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="109" r="10" stroke={GOLD} strokeWidth="3" />
    </svg>
  );
}
