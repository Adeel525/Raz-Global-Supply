import { EnquiryTable } from "@/components/admin/enquiry-table"
import { getPrisma } from "@/lib/db"

export default async function ContactAdmin() {
  const prisma = getPrisma()
  if (!prisma) return <p>The database is not configured.</p>
  const rows = await prisma.contactInquiry.findMany({ orderBy: { createdAt: "desc" } })
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold">Contact enquiries</h1>
      <EnquiryTable kind="contact" rows={rows.map((row) => ({
        id: row.id,
        title: row.name,
        detail: `${row.email}${row.company ? ` · ${row.company}` : ""}\n${row.enquiryType}\n\n${row.message}`,
        status: row.status,
        createdAt: row.createdAt,
      }))} />
    </div>
  )
}
