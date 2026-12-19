import { LegalView } from "@/components/legal/legal-view"
import { legalDocuments } from "@/content/legal"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(legalDocuments.shipping.title, legalDocuments.shipping.description, legalDocuments.shipping.path)

export default function ShippingPage() {
  return <LegalView document={legalDocuments.shipping} />
}
