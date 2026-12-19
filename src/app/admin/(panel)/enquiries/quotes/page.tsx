import { EnquiryTable } from "@/components/admin/enquiry-table"
import { getPrisma } from "@/lib/db"

export default async function QuotesAdmin() {
  const prisma = getPrisma()
  if (!prisma) return <p>The database is not configured.</p>
  const rows = await prisma.quoteRequest.findMany({ orderBy: { createdAt: "desc" } })
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold">Quote requests</h1>
      <EnquiryTable kind="quote" rows={rows.map((row) => ({
        id: row.id,
        title: `${row.fullName} · ${row.businessName}`,
        detail: `${row.email}\n${row.country}\n${row.enquiryType}\nQuantity: ${row.quantity}\nDestination: ${row.destination}\n\n${row.requirement}`,
        status: row.status,
        createdAt: row.createdAt,
      }))} />
    </div>
  )
}
