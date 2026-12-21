import { isIsoCurrency } from "@/lib/money"

export type CommercialMode = "PUBLIC_PRICE" | "QUOTE_ONLY" | "QUANTITY_TIERS"
export type PublicationStatus = "DRAFT" | "PUBLISHED"

export type CatalogProduct = {
  id: string
  name: string
  slug: string
  sku: string | null
  status: PublicationStatus
  commercialMode: CommercialMode
  priceMinor: number | null
  currency: string | null
  trackInventory: boolean
  availableQuantity: number | null
  minimumOrderQuantity: number
  imageUrl: string | null
  imageAlt: string | null
  tiers: { minQuantity: number; priceMinor: number; currency: string }[]
}

export type CartRequestLine = {
  productId: string
  quantity: number
}

export type PricedLine = {
  productId: string
  slug: string
  title: string
  sku: string | null
  quantity: number
  unitPriceMinor: number
  currency: string
  lineTotalMinor: number
  imageUrl: string | null
  imageAlt: string | null
}

export type CartIssue = {
  productId: string
  message: string
}

export type PricedCart = {
  lines: PricedLine[]
  issues: CartIssue[]
  subtotalMinor: number
  currency: string | null
}

export type CheckoutRules = {
  storeCurrency: string | null
  shippingFlatMinor: number | null
  taxRateBps: number | null
  stripeConfigured: boolean
}

const MAX_QUANTITY = 9999

export function resolveUnitPrice(
  product: CatalogProduct,
  quantity: number,
): { unitPriceMinor: number; currency: string } | null {
  if (product.commercialMode === "QUOTE_ONLY") return null

  if (product.commercialMode === "QUANTITY_TIERS") {
    const tier = product.tiers
      .filter(
        (item) =>
          item.minQuantity <= quantity &&
          item.priceMinor >= 0 &&
          isIsoCurrency(item.currency),
      )
      .sort((a, b) => b.minQuantity - a.minQuantity)[0]
    if (tier) return { unitPriceMinor: tier.priceMinor, currency: tier.currency }
  }

  if (
    product.priceMinor != null &&
    product.priceMinor >= 0 &&
    isIsoCurrency(product.currency)
  ) {
    return { unitPriceMinor: product.priceMinor, currency: product.currency }
  }

  return null
}

export function priceCart(
  products: CatalogProduct[],
  requests: CartRequestLine[],
  storeCurrency: string | null,
): PricedCart {
  const byId = new Map(products.map((product) => [product.id, product]))
  const lines: PricedLine[] = []
  const issues: CartIssue[] = []
  const seen = new Set<string>()

  for (const request of requests) {
    if (seen.has(request.productId)) {
      issues.push({ productId: request.productId, message: "This product is already in the cart." })
      continue
    }
    seen.add(request.productId)

    const product = byId.get(request.productId)
    if (!product || product.status !== "PUBLISHED") {
      issues.push({ productId: request.productId, message: "This product is no longer available." })
      continue
    }

    if (!Number.isInteger(request.quantity) || request.quantity < 1 || request.quantity > MAX_QUANTITY) {
      issues.push({ productId: request.productId, message: "Enter a valid quantity." })
      continue
    }

    if (request.quantity < product.minimumOrderQuantity) {
      issues.push({
        productId: request.productId,
        message: `The minimum order quantity is ${product.minimumOrderQuantity}.`,
      })
      continue
    }

    if (product.commercialMode === "QUOTE_ONLY") {
      issues.push({ productId: request.productId, message: "This product is available by quote only." })
      continue
    }

    if (product.trackInventory && (product.availableQuantity == null || request.quantity > product.availableQuantity)) {
      issues.push({ productId: request.productId, message: "The requested quantity is not available." })
      continue
    }

    const price = resolveUnitPrice(product, request.quantity)
    if (!price) {
      issues.push({
        productId: request.productId,
        message: "A public price is not available. Contact us for product information.",
      })
      continue
    }

    if (storeCurrency && price.currency !== storeCurrency) {
      issues.push({
        productId: request.productId,
        message: "This product is priced in a different currency from the store.",
      })
      continue
    }

    const lineTotalMinor = price.unitPriceMinor * request.quantity
    if (!Number.isSafeInteger(lineTotalMinor)) {
      issues.push({ productId: request.productId, message: "This line total cannot be calculated." })
      continue
    }

    lines.push({
      productId: product.id,
      slug: product.slug,
      title: product.name,
      sku: product.sku,
      quantity: request.quantity,
      unitPriceMinor: price.unitPriceMinor,
      currency: price.currency,
      lineTotalMinor,
      imageUrl: product.imageUrl,
      imageAlt: product.imageAlt,
    })
  }

  const currency = lines[0]?.currency ?? null
  if (currency && lines.some((line) => line.currency !== currency)) {
    return {
      lines: [],
      issues: [...issues, { productId: "", message: "The cart contains more than one currency." }],
      subtotalMinor: 0,
      currency: null,
    }
  }

  return {
    lines,
    issues,
    subtotalMinor: lines.reduce((sum, line) => sum + line.lineTotalMinor, 0),
    currency,
  }
}

export function checkoutBlockers(rules: CheckoutRules, cart: PricedCart): string[] {
  const blockers: string[] = []
  if (cart.lines.length === 0) blockers.push("Your cart is empty.")
  if (cart.issues.length > 0) blockers.push("Resolve the cart issues before checkout.")
  if (!isIsoCurrency(rules.storeCurrency)) blockers.push("Store currency is not configured.")
  if (cart.currency && rules.storeCurrency && cart.currency !== rules.storeCurrency) {
    blockers.push("The cart currency does not match the store currency.")
  }
  if (rules.shippingFlatMinor == null || rules.shippingFlatMinor < 0) {
    blockers.push("Shipping rules are not configured.")
  }
  if (rules.taxRateBps == null || rules.taxRateBps < 0 || rules.taxRateBps > 10000) {
    blockers.push("Tax rules are not configured.")
  }
  if (!rules.stripeConfigured) blockers.push("Payment processing is not configured.")
  return blockers
}

export function checkoutTotals(subtotalMinor: number, shippingFlatMinor: number, taxRateBps: number) {
  const taxMinor = Math.round((subtotalMinor * taxRateBps) / 10_000)
  return {
    taxMinor,
    shippingMinor: shippingFlatMinor,
    totalMinor: subtotalMinor + taxMinor + shippingFlatMinor,
  }
}

export function canMarkOrderPaid(verifiedByProvider: boolean): boolean {
  return verifiedByProvider === true
}
