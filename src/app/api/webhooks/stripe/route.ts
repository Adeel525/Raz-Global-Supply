import { NextResponse } from "next/server"
import { getPrisma } from "@/lib/db"
import { getStripe, markOrderPaidFromVerifiedSession, releaseReservedStock } from "@/lib/payments"

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  const stripe = getStripe()
  if (!secret || !stripe) {
    return NextResponse.json({ error: "Payment webhooks are not configured." }, { status: 503 })
  }
  const signature = request.headers.get("stripe-signature")
  if (!signature) return NextResponse.json({ error: "Missing signature." }, { status: 400 })

  const body = await request.text()
  let event
  try {
    event = stripe.webhooks.constructEvent(body, signature, secret)
  } catch {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 })
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object
    await markOrderPaidFromVerifiedSession(session)
  }

  if (event.type === "checkout.session.expired" || event.type === "checkout.session.async_payment_failed") {
    const session = event.data.object
    const prisma = getPrisma()
    const order = session.id && prisma ? await prisma.order.findUnique({ where: { providerSessionId: session.id } }) : null
    if (order) await releaseReservedStock(order.id)
  }

  return NextResponse.json({ received: true })
}
