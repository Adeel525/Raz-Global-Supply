"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { addToCart } from "@/actions/cart"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { CatalogProduct } from "@/lib/commerce"
import { resolveUnitPrice } from "@/lib/commerce"
import { formatMoney } from "@/lib/money"

export function PurchasePanel({ product, commerceEnabled }: { product: CatalogProduct; commerceEnabled: boolean }) {
  const router = useRouter()
  const [quantity, setQuantity] = useState(product.minimumOrderQuantity)
  const price = resolveUnitPrice(product, quantity)
  const quoteOnly = product.commercialMode === "QUOTE_ONLY" || !price

  return (
    <div className="mt-8 border border-[#d7d4cc] bg-white p-6">
      <p className="text-[11px] font-bold tracking-[0.16em] text-[#a77d36] uppercase">
        {product.commercialMode === "QUOTE_ONLY" ? "Quote only" : product.commercialMode === "QUANTITY_TIERS" ? "Quantity pricing" : "Public price"}
      </p>
      {price ? <p className="mt-3 font-heading text-3xl font-bold">{formatMoney(price.unitPriceMinor, price.currency)}</p> : <p className="mt-3 text-sm leading-7 text-[#5c6874]">Pricing is discussed directly for this product.</p>}
      <p className="mt-3 text-sm text-[#5c6874]">Minimum order quantity: {product.minimumOrderQuantity}</p>
      {product.trackInventory ? <p className="text-sm text-[#5c6874]">Available quantity: {product.availableQuantity ?? 0}</p> : <p className="text-sm text-[#5c6874]">Inventory is not tracked for this product.</p>}
      {product.tiers.length > 0 ? (
        <ul className="mt-4 grid gap-1 text-sm">
          {product.tiers.map((tier) => (
            <li key={`${tier.minQuantity}-${tier.priceMinor}`}>{tier.minQuantity}+ at {formatMoney(tier.priceMinor, tier.currency)}</li>
          ))}
        </ul>
      ) : null}
      {!quoteOnly && commerceEnabled ? (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <label className="text-xs font-semibold tracking-[0.08em] uppercase" htmlFor="quantity">Quantity</label>
          <Input id="quantity" className="h-11 w-24 rounded-none" type="number" min={product.minimumOrderQuantity} value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} />
          <Button variant="gold" onClick={async () => {
            const result = await addToCart(product.id, quantity)
            if (result.ok) {
              toast.success(result.message)
              router.refresh()
            } else toast.error(result.message)
          }}>Add to cart</Button>
        </div>
      ) : null}
      <Button variant="outline" className="mt-4 h-11 rounded-none" asChild>
        <Link href={`/request-a-quote?type=wholesale&product=${encodeURIComponent(product.name)}`}>Request a quote</Link>
      </Button>
    </div>
  )
}
