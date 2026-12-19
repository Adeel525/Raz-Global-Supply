import { describe, expect, it } from "vitest"
import {
  canMarkOrderPaid,
  checkoutBlockers,
  checkoutTotals,
  priceCart,
  type CatalogProduct,
} from "@/lib/commerce"

const priced: CatalogProduct = {
  id: "p1",
  name: "Sample supply item",
  slug: "sample-supply-item",
  sku: "SKU-1",
  status: "PUBLISHED",
  commercialMode: "PUBLIC_PRICE",
  priceMinor: 2500,
  currency: "USD",
  trackInventory: true,
  availableQuantity: 10,
  minimumOrderQuantity: 2,
  imageUrl: null,
  imageAlt: null,
  tiers: [],
}

describe("cart pricing", () => {
  it("recalculates a published priced product on the server inputs", () => {
    const cart = priceCart([priced], [{ productId: "p1", quantity: 2 }], "USD")
    expect(cart.issues).toEqual([])
    expect(cart.subtotalMinor).toBe(5000)
    expect(cart.lines[0]?.unitPriceMinor).toBe(2500)
  })

  it("rejects quote-only, draft, stock, and minimum-order problems", () => {
    const quote = priceCart(
      [{ ...priced, commercialMode: "QUOTE_ONLY", priceMinor: null }],
      [{ productId: "p1", quantity: 2 }],
      "USD",
    )
    expect(quote.lines).toHaveLength(0)

    const draft = priceCart([{ ...priced, status: "DRAFT" }], [{ productId: "p1", quantity: 2 }], "USD")
    expect(draft.lines).toHaveLength(0)

    const stock = priceCart([priced], [{ productId: "p1", quantity: 11 }], "USD")
    expect(stock.lines).toHaveLength(0)

    const moq = priceCart([priced], [{ productId: "p1", quantity: 1 }], "USD")
    expect(moq.lines).toHaveLength(0)
  })

  it("uses the matching quantity tier", () => {
    const cart = priceCart(
      [{
        ...priced,
        commercialMode: "QUANTITY_TIERS",
        priceMinor: 2500,
        tiers: [
          { minQuantity: 5, priceMinor: 2000, currency: "USD" },
          { minQuantity: 10, priceMinor: 1500, currency: "USD" },
        ],
      }],
      [{ productId: "p1", quantity: 6 }],
      "USD",
    )
    expect(cart.lines[0]?.unitPriceMinor).toBe(2000)
    expect(cart.subtotalMinor).toBe(12000)
  })
})

describe("checkout rules", () => {
  it("blocks payment until currency, shipping, tax, and the provider are configured", () => {
    const cart = priceCart([priced], [{ productId: "p1", quantity: 2 }], "USD")
    const blockers = checkoutBlockers(
      { storeCurrency: null, shippingFlatMinor: null, taxRateBps: null, stripeConfigured: false },
      cart,
    )
    expect(blockers.length).toBeGreaterThan(0)
    expect(blockers.some((item) => item.includes("Payment"))).toBe(true)
  })

  it("calculates tax from basis points without trusting a client total", () => {
    expect(checkoutTotals(5000, 1000, 500)).toEqual({
      taxMinor: 250,
      shippingMinor: 1000,
      totalMinor: 6250,
    })
  })

  it("never treats an unverified payment as paid", () => {
    expect(canMarkOrderPaid(false)).toBe(false)
    expect(canMarkOrderPaid(true)).toBe(true)
  })
})
