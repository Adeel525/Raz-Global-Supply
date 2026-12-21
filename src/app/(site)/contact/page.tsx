import { Suspense } from "react"
import { ContactForm } from "@/components/forms/public-forms"
import { PageHeader } from "@/components/layout/page-header"
import { SiteImage } from "@/components/media/site-image"
import { PhotoReveal } from "@/components/motion/photo-reveal"
import { Reveal } from "@/components/motion/reveal"
import { siteImages } from "@/config/site-images"
import { company } from "@/content/site"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata("Contact Us", "Send a business enquiry to Raz Global Supply.", "/contact")

export default function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  return (
    <>
      <PageHeader kicker="Contact Us" title="Tell us what you need supplied." lede="For general business inquiries, product information or commercial correspondence, please contact our team." />
      <div className="mx-auto grid max-w-[1100px] gap-12 px-[7vw] py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <PhotoReveal className="mb-8 h-48">
            <SiteImage image={siteImages.partnerships.main} fill sizes="(max-width: 1024px) 86vw, 34vw" />
          </PhotoReveal>
          <div className="grid gap-2 text-sm leading-7 text-[#5c6874]">
            {company.locationLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p>
              <a className="border-b border-gold" href={`mailto:${company.email}`}>{company.email}</a>
            </p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <Suspense fallback={null}><ContactGate searchParams={searchParams} /></Suspense>
        </Reveal>
      </div>
    </>
  )
}

async function ContactGate({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const params = await searchParams
  return <ContactForm defaultType={params.topic === "partnership" ? "partnership" : "general"} />
}
