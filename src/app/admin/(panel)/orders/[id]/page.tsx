import { notFound } from "next/navigation"
import { updateOrderStatus } from "@/actions/admin"
import { Button } from "@/components/ui/button"
import { getPrisma } from "@/lib/db"
import { formatMoney } from "@/lib/money"

export default async function OrderDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const prisma = getPrisma()
  if (!prisma) return <p>The database is not configured.</p>
  const order = await prisma.order.findUnique({ where: { id }, include: { customer: true, items: true } })
  if (!order) notFound()
  const billing = order.billingSnapshot as { line1?: string; city?: string; country?: string }
  return (
    <div className="grid max-w-3xl gap-6">
      <h1 className="font-heading text-3xl font-bold">{order.reference}</h1>
      <p className="text-sm">{order.customer.name} · {order.customer.email}{order.customer.company ? ` · ${order.customer.company}` : ""}</p>
      <p className="text-sm">Billing: {billing.line1}, {billing.city}, {billing.country}</p>
      <ul className="grid gap-2 text-sm">
        {order.items.map((item) => (
          <li key={item.id}>{item.quantity} × {item.title}{item.sku ? ` (${item.sku})` : ""} — {formatMoney(item.lineTotalMinor, item.currency)}</li>
        ))}
      </ul>
      <p className="text-sm">Subtotal {formatMoney(order.subtotalMinor, order.currency)} · Tax {formatMoney(order.taxMinor, order.currency)} · Shipping {formatMoney(order.shippingMinor, order.currency)} · Total {formatMoney(order.totalMinor, order.currency)}</p>
      <form className="grid max-w-sm gap-3" action={async (formData) => {
        "use server"
        await updateOrderStatus(id, String(formData.get("fulfilment")) as "UNFULFILLED", String(formData.get("payment")) as "PENDING")
      }}>
        <label className="grid gap-1 text-sm">Fulfilment
          <select name="fulfilment" defaultValue={order.fulfilmentStatus} className="h-11 border bg-white px-3">
            {["UNFULFILLED", "PROCESSING", "SHIPPED", "CANCELLED"].map((status) => <option key={status}>{status}</option>)}
          </select>
        </label>
        <label className="grid gap-1 text-sm">Payment record
          <select name="payment" defaultValue={order.paymentStatus} className="h-11 border bg-white px-3">
            {["UNPAID", "PENDING", "PAID", "FAILED", "REFUNDED", "NOT_REQUIRED"].map((status) => <option key={status}>{status}</option>)}
          </select>
        </label>
        <p className="text-xs text-[#5c6874]">Choosing Paid does not mark an unpaid order as paid. That status only comes from the payment provider.</p>
        <Button type="submit" variant="gold">Update order</Button>
      </form>
    </div>
  )
}
