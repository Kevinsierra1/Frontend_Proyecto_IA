const COP_FORMATTER = new Intl.NumberFormat('es-CO', {
  maximumFractionDigits: 0,
})

/** Formats an integer amount as Colombian thousands-separated digits (e.g. `1234567` → `"1.234.567"`). */
export function formatCurrencyDigits(amount: number): string {
  return COP_FORMATTER.format(amount)
}

/** Formats an integer amount as a full COP currency string (e.g. `1234567` → `"$ 1.234.567"`). */
export function formatCurrencyCOP(amount: number): string {
  return `$ ${formatCurrencyDigits(amount)}`
}

/** Strips everything but digits from user input and returns the numeric value. */
export function parseCurrencyInput(raw: string): number {
  const digitsOnly = raw.replace(/\D/g, '')
  return digitsOnly ? Number(digitsOnly) : 0
}
