/** Standard amortized monthly payment. */
export function monthlyPayment(principal: number, aprPercent: number, months: number): number {
  if (months <= 0) return 0;
  const r = aprPercent / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

export function loanSummary(principal: number, aprPercent: number, months: number) {
  const monthly = monthlyPayment(principal, aprPercent, months);
  const totalPaid = monthly * months;
  return { monthly, totalPaid, totalInterest: totalPaid - principal };
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const usdWhole = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const formatCurrency = (value: number, whole = false) =>
  (whole ? usdWhole : usd).format(value);
