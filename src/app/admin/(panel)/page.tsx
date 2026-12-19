import Link from "next/link"
import { getDashboard } from "@/lib/admin-data"

export default async function AdminHome() {
  const data = await getDashboard()
  if (!data.configured) return <p>Connect DATABASE_URL before the dashboard can read the business.</p>
  if ("error" in data) return <p role="alert">The database is configured but could not be reached.</p>
  const cards = [
    ["Products", data.products],
    ["Published", data.published],
    ["Open quotes", data.quotes],
    ["Open supplier enquiries", data.suppliers],
    ["Open contact enquiries", data.contacts],
  ]
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold">Overview</h1>
      <p className="mt-2 text-sm text-[#5c6874]">Counts come from stored records. Empty means there is nothing to report yet.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map(([label, value]) => (
          <li key={String(label)} className="border border-[#d7d4cc] bg-white p-4">
            <p className="text-[11px] tracking-[0.14em] uppercase">{label}</p>
            <p className="mt-2 font-heading text-3xl font-bold">{value}</p>
          </li>
        ))}
      </ul>
      <section className="mt-10">
        <h2 className="font-heading text-xl font-bold">Payment status</h2>
        {data.paymentGroups.length === 0 ? <p className="mt-3 text-sm">No orders yet.</p> : (
          <ul className="mt-3 text-sm">{data.paymentGroups.map((group) => <li key={group.paymentStatus}>{group.paymentStatus}: {group._count}</li>)}</ul>
        )}
      </section>
      <section className="mt-10">
        <h2 className="font-heading text-xl font-bold">Recent orders</h2>
        {data.orders.length === 0 ? <p className="mt-3 text-sm">No orders yet.</p> : (
          <ul className="mt-3 grid gap-2 text-sm">
            {data.orders.map((order) => <li key={order.id}><Link className="underline" href={`/admin/orders/${order.id}`}>{order.reference}</Link> — {order.paymentStatus} — {order.customer.name}</li>)}
          </ul>
        )}
      </section>
    </div>
  )
}
