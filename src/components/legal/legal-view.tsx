import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { PageHeader } from "@/components/layout/page-header"
import type { LegalDocument } from "@/content/legal"

export function LegalView({ document }: { document: LegalDocument }) {
  return (
    <>
      <PageHeader kicker="Legal" title={document.title} lede={document.description} />
      <article className="mx-auto max-w-3xl px-[7vw] py-16">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink asChild><Link href="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>{document.title}</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Badge variant="outline" className="mt-8 rounded-none">Owner review required</Badge>
        <p className="mt-4 border border-gold bg-[#fff8ea] p-4 text-sm leading-7" role="note">{document.notice}</p>
        {document.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="font-heading text-2xl font-bold">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-3 text-sm leading-8 text-[#5c6874]">{paragraph}</p>)}
          </section>
        ))}
      </article>
    </>
  )
}
