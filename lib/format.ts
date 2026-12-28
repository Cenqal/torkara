/** Formats an amount held in the platform base currency (NGN). Currency conversion arrives with the backend. */
export function formatMoney(amount: number, currency = "NGN"): string {
  return new Intl.NumberFormat("en", { style: "currency", currency, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(amount);
}
