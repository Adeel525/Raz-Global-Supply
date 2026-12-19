import { LegalView } from "@/components/legal/legal-view"
import { legalDocuments } from "@/content/legal"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(legalDocuments.privacy.title, legalDocuments.privacy.description, legalDocuments.privacy.path)

export default function PrivacyPage() {
  return <LegalView document={legalDocuments.privacy} />
}
