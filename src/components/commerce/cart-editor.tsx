"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { removeFromCart, updateCartQuantity } from "@/actions/cart"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { PricedCart } from "@/lib/commerce"
import { formatMoney } from "@/lib/money"

export function CartEditor({ cart }: { cart: PricedCart }) {
  const router = useRouter()
  if (cart.lines.length === 0 && cart.issues.length === 0) {
    return (
      <div className="border border-dashed border-[#c8c2b4] bg-white p-10">
        <p className="text-sm leading-7">Your cart is empty.</p>
        <Button variant="gold" className="mt-6" asChild><Link href="/products">Continue shopping</Link></Button>
      </div>
    )
  }
  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
      <ul className="grid gap-4">
        {cart.issues.map((issue) => (
          <li key={`${issue.productId}-${issue.message}`} className="border border-destructive/40 bg-white p-4 text-sm" role="alert">{issue.message}</li>
        ))}
        {cart.lines.map((line) => (
          <li key={line.productId} className="grid grid-cols-[72px_1fr] gap-4 border border-[#d7d4cc] bg-white p-4">
            {line.imageUrl ? <Image src={line.imageUrl} alt={line.imageAlt ?? ""} width={72} height={72} unoptimized className="h-[72px] w-[72px] object-cover" /> : <div className="grid h-[72px] w-[72px] place-items-center bg-navy text-xs text-gold">R</div>}
            <div>
              <Link href={`/products/${line.slug}`} className="font-heading text-lg font-bold">{line.title}</Link>
              {line.sku ? <p className="text-xs text-[#5c6874]">SKU {line.sku}</p> : null}
              <p className="mt-2 text-sm">{formatMoney(line.unitPriceMinor, line.currency)}</p>
              <div className="mt-3 flex items-center gap-3">
                <label className="sr-only" htmlFor={`qty-${line.productId}`}>Quantity for {line.title}</label>
                <Input id={`qty-${line.productId}`} className="h-10 w-20 rounded-none" type="number" min={1} defaultValue={line.quantity} onChange={async (event) => {
                  const result = await updateCartQuantity(line.productId, Number(event.target.value))
                  if (!result.ok) toast.error(result.message)
                  router.refresh()
                }} />
                <button type="button" className="text-xs font-bold tracking-[0.08em] uppercase" onClick={async () => { await removeFromCart(line.productId); router.refresh() }}>Remove</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <aside className="h-fit border border-[#d7d4cc] bg-white p-6">
        <h2 className="font-heading text-xl font-bold">Summary</h2>
        <p className="mt-4 text-sm">Subtotal {cart.currency ? formatMoney(cart.subtotalMinor, cart.currency) : "—"}</p>
        <p className="mt-2 text-xs leading-6 text-[#5c6874]">Shipping, tax, and the final total are calculated on the server at checkout. They are not taken from this page.</p>
        <Button variant="gold" className="mt-6 w-full" asChild><Link href="/checkout">Checkout</Link></Button>
        <Button variant="outline" className="mt-3 w-full rounded-none" asChild><Link href="/products">Continue shopping</Link></Button>
      </aside>
    </div>
  )
}
