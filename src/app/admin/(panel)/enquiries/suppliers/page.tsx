import { EnquiryTable } from "@/components/admin/enquiry-table"
import { getPrisma } from "@/lib/db"

export default async function SuppliersAdmin() {
  const prisma = getPrisma()
  if (!prisma) return <p>The database is not configured.</p>
  const rows = await prisma.supplierInquiry.findMany({ orderBy: { createdAt: "desc" } })
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold">Supplier enquiries</h1>
      <EnquiryTable kind="supplier" rows={rows.map((row) => ({
        id: row.id,
        title: `${row.supplierName} · ${row.company}`,
        detail: `${row.contactPerson} · ${row.email}\n${row.country}\n${row.productCategory}\n\n${row.description}`,
        status: row.status,
        createdAt: row.createdAt,
      }))} />
    </div>
  )
}
