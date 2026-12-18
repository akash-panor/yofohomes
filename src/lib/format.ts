/** Indian-grouped rupee format: 1234567 -> "₹12,34,567". */
export function formatINR(value: number): string {
  const digits = Math.round(value).toString();
  const last3 = digits.slice(-3);
  const rest = digits.slice(0, -3);
  return "₹" + (rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3 : last3);
}

/** Paise to a rupee label: 5500000 -> "₹55,000". */
export const rupees = (paise: number) => formatINR(paise / 100);

/** Short rupee label for tight spots: 5500000 -> "₹55K", 12000000 -> "₹1.2L". */
export function rupeesShort(paise: number): string {
  const r = paise / 100;
  if (r >= 100_000) return `₹${+(r / 100_000).toFixed(r >= 1_000_000 ? 0 : 1)}L`;
  if (r >= 1000) return `₹${+(r / 1000).toFixed(r >= 10_000 ? 0 : 1)}K`;
  return formatINR(r);
}

/** 600 -> "600 m", 1250 -> "1.3 km", 12000 -> "12 km". */
export function distance(m: number): string {
  if (m < 1000) return `${Math.round(m / 10) * 10} m`;
  const km = m / 1000;
  return `${km < 10 ? +km.toFixed(1) : Math.round(km)} km`;
}

/** 1 -> "1 month", 11 -> "11 months". */
export const months = (n: number) => `${n} month${n === 1 ? "" : "s"}`;
