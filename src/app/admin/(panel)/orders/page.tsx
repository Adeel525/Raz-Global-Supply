import Link from "next/link"
import { getPrisma } from "@/lib/db"
import { formatMoney } from "@/lib/money"

export default async function OrdersPage() {
  const prisma = getPrisma()
  if (!prisma) return <p>The database is not configured.</p>
  const orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" }, include: { customer: true } })
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold">Orders</h1>
      {orders.length === 0 ? <p className="mt-4 text-sm">No orders have been placed.</p> : (
        <table className="mt-6 w-full text-left text-sm">
          <thead><tr className="border-b"><th className="py-2">Reference</th><th>Customer</th><th>Total</th><th>Payment</th><th>Fulfilment</th></tr></thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b">
                <td className="py-3"><Link className="underline" href={`/admin/orders/${order.id}`}>{order.reference}</Link></td>
                <td>{order.customer.name}</td>
                <td>{formatMoney(order.totalMinor, order.currency)}</td>
                <td>{order.paymentStatus}</td>
                <td>{order.fulfilmentStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
