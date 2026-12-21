import { Suspense } from "react"
import { connection } from "next/server"
import { CartEditor } from "@/components/commerce/cart-editor"
import { PageHeader } from "@/components/layout/page-header"
import { priceCart } from "@/lib/commerce"
import { getProductsForCart } from "@/lib/catalog"
import { readCartRequests } from "@/lib/cart-store"
import { isDatabaseConfigured } from "@/lib/db"
import { pageMetadata } from "@/lib/metadata"
import { getSettings, resolveStoreCurrency } from "@/lib/settings"

export const metadata = pageMetadata("Cart", "Review products selected for purchase from Raz Global Supply.", "/cart")

async function CartBody() {
  await connection()
  if (!isDatabaseConfigured()) {
    return <p className="text-sm leading-7">The shopping cart is not available right now. Please contact our team for product information.</p>
  }
  const requests = await readCartRequests()
  const products = await getProductsForCart(requests.map((line) => line.productId))
  const settings = await getSettings()
  const cart = priceCart(products, requests, resolveStoreCurrency(settings))
  return <CartEditor cart={cart} />
}

export default function CartPage() {
  return (
    <>
      <PageHeader kicker="Cart" title="Your selection." lede="Quantities can be changed here. Prices are recalculated on the server from the current catalogue." />
      <div className="mx-auto max-w-[1440px] px-[7vw] py-12">
        <Suspense fallback={<div className="h-40 animate-pulse bg-[#e7e4dc]" />}>
          <CartBody />
        </Suspense>
      </div>
    </>
  )
}
