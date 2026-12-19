import { LegalView } from "@/components/legal/legal-view"
import { legalDocuments } from "@/content/legal"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(legalDocuments.terms.title, legalDocuments.terms.description, legalDocuments.terms.path)

export default function TermsPage() {
  return <LegalView document={legalDocuments.terms} />
}
