import { Suspense } from "react"
import { connection } from "next/server"
import { CheckoutForm } from "@/components/commerce/checkout-form"
import { PageHeader } from "@/components/layout/page-header"
import { getProductsForCart } from "@/lib/catalog"
import { readCartRequests } from "@/lib/cart-store"
import { checkoutBlockers, checkoutTotals, priceCart } from "@/lib/commerce"
import { isDatabaseConfigured } from "@/lib/db"
import { formatMoney } from "@/lib/money"
import { pageMetadata } from "@/lib/metadata"
import { commerceStatus, getSettings } from "@/lib/settings"

export const metadata = pageMetadata("Checkout", "Secure checkout for published, publicly priced products.", "/checkout")

async function CheckoutBody({ cancelled }: { cancelled: boolean }) {
  await connection()
  if (!isDatabaseConfigured()) return <p className="text-sm">Checkout is not available right now. Please contact our team for product information.</p>
  const requests = await readCartRequests()
  const products = await getProductsForCart(requests.map((line) => line.productId))
  const settings = await getSettings()
  const rules = commerceStatus(settings)
  const cart = priceCart(products, requests, rules.storeCurrency)
  const blockers = checkoutBlockers({
    storeCurrency: rules.storeCurrency,
    shippingFlatMinor: rules.shippingFlatMinor,
    taxRateBps: rules.taxRateBps,
    stripeConfigured: rules.stripeConfigured,
  }, cart)
  const totals = cart.currency && rules.shippingFlatMinor != null && rules.taxRateBps != null && blockers.length === 0
    ? checkoutTotals(cart.subtotalMinor, rules.shippingFlatMinor, rules.taxRateBps)
    : null
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
      <CheckoutForm disabledReason={blockers[0]} />
      <aside className="h-fit border border-[#d7d4cc] bg-white p-6 text-sm leading-7">
        <h2 className="font-heading text-xl font-bold">Order summary</h2>
        {cancelled ? <p className="mt-3" role="status">The payment provider returned you here. Nothing was marked as paid.</p> : null}
        <ul className="mt-4 grid gap-2">
          {cart.lines.map((line) => <li key={line.productId}>{line.quantity} × {line.title}</li>)}
        </ul>
        {totals && cart.currency ? (
          <dl className="mt-4 grid gap-1">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatMoney(cart.subtotalMinor, cart.currency)}</dd></div>
            <div className="flex justify-between"><dt>Tax</dt><dd>{formatMoney(totals.taxMinor, cart.currency)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{formatMoney(totals.shippingMinor, cart.currency)}</dd></div>
            <div className="flex justify-between font-bold"><dt>Total</dt><dd>{formatMoney(totals.totalMinor, cart.currency)}</dd></div>
          </dl>
        ) : <p className="mt-4">A payable total is shown only when currency, shipping, tax and payment configuration are all present.</p>}
      </aside>
    </div>
  )
}

export default function CheckoutPage({ searchParams }: { searchParams: Promise<{ cancelled?: string }> }) {
  return (
    <>
      <PageHeader kicker="Checkout" title="Payment stays closed until it can be verified." lede="Customer details are collected here. An order is created as pending and is marked paid only after the payment provider confirms it." />
      <div className="mx-auto max-w-[1100px] px-[7vw] py-12">
        <Suspense fallback={<div className="h-40 animate-pulse bg-[#e7e4dc]" />}>
          <CheckoutGate searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  )
}

async function CheckoutGate({ searchParams }: { searchParams: Promise<{ cancelled?: string }> }) {
  const params = await searchParams
  return <CheckoutBody cancelled={params.cancelled === "1"} />
}
