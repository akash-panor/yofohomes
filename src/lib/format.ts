/** Indian-grouped rupee format: 1234567 -> "₹12,34,567". */
export function formatINR(value: number): string {
  const digits = Math.round(value).toString();
  const last3 = digits.slice(-3);
  const rest = digits.slice(0, -3);
  return "₹" + (rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3 : last3);
}
