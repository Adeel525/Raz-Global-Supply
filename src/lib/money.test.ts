import { describe, expect, it } from "vitest"
import { formatMoney, isIsoCurrency, minorUnitDigits, parseMinorUnits } from "@/lib/money"

describe("money", () => {
  it("accepts ISO currency codes only", () => {
    expect(isIsoCurrency("USD")).toBe(true)
    expect(isIsoCurrency("usd")).toBe(false)
    expect(isIsoCurrency("US")).toBe(false)
  })

  it("formats minor units with the currency exponent", () => {
    expect(formatMoney(1999, "USD")).toContain("19.99")
    expect(formatMoney(1999, "USD")).toContain("USD")
    expect(minorUnitDigits("JPY")).toBe(0)
    expect(formatMoney(500, "JPY")).toContain("500")
  })

  it("rejects non-integer money input", () => {
    expect(parseMinorUnits("1999")).toBe(1999)
    expect(parseMinorUnits("19.99")).toBeNull()
    expect(parseMinorUnits("-1")).toBeNull()
  })
})
