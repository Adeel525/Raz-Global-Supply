import { updateEnquiryStatusForm } from "@/actions/admin"
import { Button } from "@/components/ui/button"

type Row = { id: string; title: string; detail: string; status: "NEW" | "IN_REVIEW" | "CLOSED"; createdAt: Date }

export function EnquiryTable({ kind, rows }: { kind: "quote" | "supplier" | "contact"; rows: Row[] }) {
  if (rows.length === 0) return <p className="mt-4 text-sm">No enquiries yet.</p>
  return (
    <ul className="mt-6 grid gap-4">
      {rows.map((row) => (
        <li key={row.id} className="border border-[#d7d4cc] bg-white p-4 text-sm">
          <p className="font-semibold">{row.title}</p>
          <p className="mt-2 whitespace-pre-wrap leading-6 text-[#5c6874]">{row.detail}</p>
          <p className="mt-2 text-xs">{row.createdAt.toISOString()}</p>
          <form className="mt-3 flex items-center gap-3" action={updateEnquiryStatusForm}>
            <input type="hidden" name="kind" value={kind} />
            <input type="hidden" name="id" value={row.id} />
            <select name="status" defaultValue={row.status} className="h-10 border bg-white px-2">
              <option value="NEW">NEW</option>
              <option value="IN_REVIEW">IN_REVIEW</option>
              <option value="CLOSED">CLOSED</option>
            </select>
            <Button type="submit" variant="outline" className="rounded-none">Update</Button>
          </form>
        </li>
      ))}
    </ul>
  )
}
