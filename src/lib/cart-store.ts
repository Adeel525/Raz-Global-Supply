import { createHmac, timingSafeEqual } from "crypto"
import { cookies } from "next/headers"
import type { CartRequestLine } from "@/lib/commerce"

const COOKIE = "rgs_cart"

function encode(lines: CartRequestLine[]): string | null {
  const secret = process.env.AUTH_SECRET
  if (!secret) return null
  const payload = Buffer.from(JSON.stringify(lines)).toString("base64url")
  const signature = createHmac("sha256", secret).update(payload).digest("base64url")
  return `${payload}.${signature}`
}

function decode(token: string | undefined): CartRequestLine[] {
  const secret = process.env.AUTH_SECRET
  if (!secret || !token) return []
  const splitAt = token.lastIndexOf(".")
  if (splitAt <= 0) return []
  const payload = token.slice(0, splitAt)
  const signature = token.slice(splitAt + 1)
  const expected = createHmac("sha256", secret).update(payload).digest("base64url")
  const actualBuffer = Buffer.from(signature)
  const expectedBuffer = Buffer.from(expected)
  if (actualBuffer.length !== expectedBuffer.length || !timingSafeEqual(actualBuffer, expectedBuffer)) return []
  try {
    const parsed: unknown = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"))
    if (!Array.isArray(parsed)) return []
    return parsed.flatMap((item) => {
      if (!item || typeof item !== "object") return []
      const productId = "productId" in item ? item.productId : null
      const quantity = "quantity" in item ? item.quantity : null
      if (typeof productId !== "string" || typeof quantity !== "number") return []
      return [{ productId, quantity }]
    })
  } catch {
    return []
  }
}

export async function readCartRequests(): Promise<CartRequestLine[]> {
  const store = await cookies()
  return decode(store.get(COOKIE)?.value)
}

export async function writeCartRequests(lines: CartRequestLine[]): Promise<boolean> {
  const token = encode(lines)
  if (!token) return false
  const store = await cookies()
  store.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  })
  return true
}

export function cartCount(lines: CartRequestLine[]): number {
  return lines.reduce((sum, line) => sum + (Number.isInteger(line.quantity) ? line.quantity : 0), 0)
}
