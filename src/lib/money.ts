const currencyPattern = /^[A-Z]{3}$/

export function isIsoCurrency(code: string | null | undefined): code is string {
  return typeof code === "string" && currencyPattern.test(code)
}

export function minorUnitDigits(currency: string): number {
  if (!isIsoCurrency(currency)) return 2
  try {
    const digits = new Intl.NumberFormat("en", {
      style: "currency",
      currency,
    }).resolvedOptions().maximumFractionDigits
    return typeof digits === "number" ? digits : 2
  } catch {
    return 2
  }
}

export function formatMoney(minor: number, currency: string): string {
  const digits = minorUnitDigits(currency)
  const major = minor / 10 ** digits
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency: isIsoCurrency(currency) ? currency : "USD",
      currencyDisplay: "code",
    }).format(major)
  } catch {
    return `${major.toFixed(digits)} ${currency}`
  }
}

export function parseMinorUnits(value: string): number | null {
  const trimmed = value.trim()
  if (!/^\d+$/.test(trimmed)) return null
  const parsed = Number(trimmed)
  if (!Number.isSafeInteger(parsed)) return null
  return parsed
}
