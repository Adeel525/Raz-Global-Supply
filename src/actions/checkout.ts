"use server"

import { revalidatePath } from "next/cache"
import { getProductsForCart } from "@/lib/catalog"
import { checkoutBlockers, checkoutTotals, priceCart } from "@/lib/commerce"
import { readCartRequests, writeCartRequests } from "@/lib/cart-store"
import { getPrisma } from "@/lib/db"
import { siteUrl } from "@/lib/metadata"
import { getStripe } from "@/lib/payments"
import { createOrderReference } from "@/lib/slug"
import { commerceStatus, getSettings } from "@/lib/settings"
import { checkoutSchema, fieldErrors } from "@/lib/validators"

export type CheckoutState = {
  ok: boolean
  message: string
  url?: string
  fieldErrors?: Record<string, string>
}

export async function placeOrder(input: unknown): Promise<CheckoutState> {
  const parsed = checkoutSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false, message: "Check the highlighted fields.", fieldErrors: fieldErrors(parsed.error) }
  }
  const prisma = getPrisma()
  if (!prisma) return { ok: false, message: "Checkout needs a configured database." }

  const requests = await readCartRequests()
  const products = await getProductsForCart(requests.map((line) => line.productId))
  const settings = await getSettings()
  const rules = commerceStatus(settings)
  const cart = priceCart(products, requests, rules.storeCurrency)
  const blockers = checkoutBlockers(
    {
      storeCurrency: rules.storeCurrency,
      shippingFlatMinor: rules.shippingFlatMinor,
      taxRateBps: rules.taxRateBps,
      stripeConfigured: rules.stripeConfigured,
    },
    cart,
  )
  if (blockers.length > 0) return { ok: false, message: blockers[0] ?? "Checkout is not available." }

  const currency = cart.currency
  const shippingFlatMinor = rules.shippingFlatMinor
  const taxRateBps = rules.taxRateBps
  if (!currency || shippingFlatMinor == null || taxRateBps == null) {
    return { ok: false, message: "Checkout totals are not configured." }
  }
  const totals = checkoutTotals(cart.subtotalMinor, shippingFlatMinor, taxRateBps)
  const shipping = parsed.data.sameAddress ? parsed.data.billing : parsed.data.shipping
  const base = siteUrl()?.origin ?? process.env.NEXT_PUBLIC_SITE_URL
  if (!base) return { ok: false, message: "Set NEXT_PUBLIC_SITE_URL before starting a payment." }

  let orderId = ""
  try {
    const order = await prisma.$transaction(async (tx) => {
      for (const line of cart.lines) {
        const product = products.find((item) => item.id === line.productId)
        if (!product) throw new Error("STOCK")
        if (product.trackInventory) {
          const reserved = await tx.product.updateMany({
            where: {
              id: line.productId,
              status: "PUBLISHED",
              trackInventory: true,
              availableQuantity: { gte: line.quantity },
            },
            data: { availableQuantity: { decrement: line.quantity } },
          })
          if (reserved.count !== 1) throw new Error("STOCK")
        } else {
          const current = await tx.product.findFirst({ where: { id: line.productId, status: "PUBLISHED" } })
          if (!current) throw new Error("STOCK")
        }
      }
      const customer = await tx.customer.create({
        data: {
          name: parsed.data.name,
          email: parsed.data.email,
          company: parsed.data.company || null,
          addresses: {
            create: [
              { kind: "billing", ...addressData(parsed.data.billing) },
              { kind: "shipping", ...addressData(shipping) },
            ],
          },
        },
      })
      return tx.order.create({
        data: {
          customerId: customer.id,
          reference: createOrderReference(),
          subtotalMinor: cart.subtotalMinor,
          taxMinor: totals.taxMinor,
          shippingMinor: totals.shippingMinor,
          totalMinor: totals.totalMinor,
          currency,
          paymentStatus: "PENDING",
          billingSnapshot: parsed.data.billing,
          shippingSnapshot: shipping,
          items: {
            create: cart.lines.map((line) => ({
              productId: line.productId,
              title: line.title,
              sku: line.sku,
              quantity: line.quantity,
              unitPriceMinor: line.unitPriceMinor,
              currency: line.currency,
              lineTotalMinor: line.lineTotalMinor,
            })),
          },
        },
      })
    })
    orderId = order.id

    const stripe = getStripe()
    if (!stripe) throw new Error("PAYMENT")
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: parsed.data.email,
      client_reference_id: order.id,
      metadata: { orderId: order.id },
      success_url: `${base}/checkout/confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/checkout?cancelled=1`,
      line_items: [
        ...cart.lines.map((line) => ({
          quantity: line.quantity,
          price_data: {
            currency: line.currency.toLowerCase(),
            unit_amount: line.unitPriceMinor,
            product_data: { name: line.title },
          },
        })),
        ...(totals.taxMinor > 0
          ? [{
              quantity: 1,
              price_data: {
                currency: currency.toLowerCase(),
                unit_amount: totals.taxMinor,
                product_data: { name: "Tax" },
              },
            }]
          : []),
      ],
      shipping_options: [{
        shipping_rate_data: {
          display_name: "Shipping",
          type: "fixed_amount" as const,
          fixed_amount: { amount: totals.shippingMinor, currency: currency.toLowerCase() },
        },
      }],
    })
    if (!session.url) throw new Error("PAYMENT")
    await prisma.order.update({ where: { id: order.id }, data: { providerSessionId: session.id } })
    await writeCartRequests([])
    revalidatePath("/cart")
    return { ok: true, message: "Redirecting to the payment provider.", url: session.url }
  } catch (error) {
    if (orderId) {
      const { releaseReservedStock } = await import("@/lib/payments")
      await releaseReservedStock(orderId).catch(() => undefined)
    }
    const message = error instanceof Error && error.message === "STOCK"
      ? "One of the products is no longer available in the requested quantity."
      : "Payment could not be started. No order has been marked as paid."
    return { ok: false, message }
  }
}

function addressData(address: { line1: string; line2?: string; city: string; region?: string; postalCode: string; country: string }) {
  return {
    line1: address.line1,
    line2: address.line2 || null,
    city: address.city,
    region: address.region || null,
    postalCode: address.postalCode,
    country: address.country,
  }
}
