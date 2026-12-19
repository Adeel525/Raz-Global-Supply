import Stripe from "stripe"
import { canMarkOrderPaid } from "@/lib/commerce"
import { getPrisma } from "@/lib/db"

export function stripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY && process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
}

export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) return null
  return new Stripe(key)
}

export async function markOrderPaidFromVerifiedSession(session: Stripe.Checkout.Session) {
  if (!canMarkOrderPaid(session.payment_status === "paid")) return { paid: false as const }
  const prisma = getPrisma()
  if (!prisma || !session.id) return { paid: false as const }
  const order = await prisma.order.findUnique({ where: { providerSessionId: session.id } })
  if (!order) return { paid: false as const }
  if (order.paymentStatus === "PAID") return { paid: true as const, reference: order.reference }
  const paymentIntent = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id
  await prisma.order.update({
    where: { id: order.id },
    data: {
      paymentStatus: "PAID",
      providerPaymentId: paymentIntent ?? null,
    },
  })
  return { paid: true as const, reference: order.reference }
}

export async function releaseReservedStock(orderId: string) {
  const prisma = getPrisma()
  if (!prisma) return
  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { items: true } })
  if (!order || order.paymentStatus === "PAID" || order.paymentStatus === "FAILED") return
  await prisma.$transaction(async (tx) => {
    for (const item of order.items) {
      if (!item.productId) continue
      await tx.product.updateMany({
        where: { id: item.productId, trackInventory: true },
        data: { availableQuantity: { increment: item.quantity } },
      })
    }
    await tx.order.update({
      where: { id: order.id },
      data: { paymentStatus: "FAILED", fulfilmentStatus: "CANCELLED" },
    })
  })
}
