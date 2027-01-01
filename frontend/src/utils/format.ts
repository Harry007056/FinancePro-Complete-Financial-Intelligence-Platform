export function formatCurrency(value: number, currency = "INR"): string {
  if (localStorage.getItem("financepro-privacy-mode") === "true") return "••••••";
  const selectedCurrency = currency === "INR"
    ? localStorage.getItem("financepro-currency") || currency
    : currency;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: selectedCurrency,
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);
}
