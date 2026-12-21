import { Suspense } from "react"
import { connection } from "next/server"
import { PageHeader } from "@/components/layout/page-header"
import { pageMetadata } from "@/lib/metadata"
import { getStripe, markOrderPaidFromVerifiedSession } from "@/lib/payments"

export const metadata = pageMetadata("Order confirmation", "Payment status for a Raz Global Supply checkout.", "/checkout/confirmation")

async function Confirmation({ sessionId }: { sessionId?: string }) {
  await connection()
  if (!sessionId) return <p>This confirmation page needs a completed checkout. Please contact our team if you need help with an order.</p>
  const stripe = getStripe()
  if (!stripe) return <p>Payment confirmation is not available right now. Please contact our team if you need help with an order.</p>
  const session = await stripe.checkout.sessions.retrieve(sessionId)
  const result = await markOrderPaidFromVerifiedSession(session)
  if (result.paid) return <p role="status">Payment confirmed by the provider{result.reference ? ` for order ${result.reference}` : ""}.</p>
  return <p role="status">The payment provider has not confirmed a successful payment. The order remains unpaid.</p>
}

export default function ConfirmationPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  return (
    <>
      <PageHeader kicker="Checkout" title="Payment status" lede="This page reports only what the payment provider confirms." />
      <div className="mx-auto max-w-3xl px-[7vw] py-12 text-sm leading-7">
        <Suspense fallback={<p>Checking payment status.</p>}>
          <ConfirmationGate searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  )
}

async function ConfirmationGate({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const params = await searchParams
  return <Confirmation sessionId={params.session_id} />
}
