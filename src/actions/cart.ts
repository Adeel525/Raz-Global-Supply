"use server"

import { revalidatePath } from "next/cache"
import { getProductsForCart } from "@/lib/catalog"
import { priceCart, type CartRequestLine } from "@/lib/commerce"
import { cartCount, readCartRequests, writeCartRequests } from "@/lib/cart-store"
import { getPrisma } from "@/lib/db"
import { getSettings, resolveStoreCurrency } from "@/lib/settings"

export type CartState = { ok: boolean; message: string; count: number }

async function persist(lines: CartRequestLine[]): Promise<CartState> {
  if (!getPrisma()) return { ok: false, message: "The product database is not configured.", count: 0 }
  const products = await getProductsForCart(lines.map((line) => line.productId))
  const settings = await getSettings()
  const priced = priceCart(products, lines, resolveStoreCurrency(settings))
  const saved = await writeCartRequests(priced.lines.map((line) => ({ productId: line.productId, quantity: line.quantity })))
  if (!saved) return { ok: false, message: "Cart storage needs AUTH_SECRET before it can be saved.", count: 0 }
  revalidatePath("/cart")
  return {
    ok: priced.issues.length === 0,
    message: priced.issues[0]?.message ?? "Cart updated.",
    count: cartCount(priced.lines),
  }
}

export async function addToCart(productId: string, quantity: number): Promise<CartState> {
  const current = await readCartRequests()
  const existing = current.find((line) => line.productId === productId)
  const next = existing
    ? current.map((line) => line.productId === productId ? { ...line, quantity: line.quantity + quantity } : line)
    : [...current, { productId, quantity }]
  const result = await persist(next)
  if (!result.ok) return result
  return { ...result, message: "Added to the cart." }
}

export async function updateCartQuantity(productId: string, quantity: number): Promise<CartState> {
  const current = await readCartRequests()
  const next = quantity < 1
    ? current.filter((line) => line.productId !== productId)
    : current.map((line) => line.productId === productId ? { ...line, quantity } : line)
  return persist(next)
}

export async function removeFromCart(productId: string): Promise<CartState> {
  const current = await readCartRequests()
  const result = await persist(current.filter((line) => line.productId !== productId))
  return { ...result, ok: true, message: "Removed from the cart." }
}
