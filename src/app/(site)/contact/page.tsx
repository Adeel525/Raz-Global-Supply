import { Suspense } from "react"
import { connection } from "next/server"
import { ContactForm } from "@/components/forms/public-forms"
import { PageHeader } from "@/components/layout/page-header"
import { SiteImage } from "@/components/media/site-image"
import { PhotoReveal } from "@/components/motion/photo-reveal"
import { Reveal } from "@/components/motion/reveal"
import { siteImages } from "@/config/site-images"
import { pageMetadata } from "@/lib/metadata"
import { commerceStatus, getSettings } from "@/lib/settings"

export const metadata = pageMetadata("Contact", "Send a business enquiry to Raz Global Supply.", "/contact")

async function Details() {
  await connection()
  const email = commerceStatus(await getSettings()).contactEmail
  if (!email) {
    return <p className="text-sm leading-7 text-[#5c6874]">A public business email, phone number and address have not been published. Use the form. The enquiry is stored when the database is connected, and email notification is sent only when a provider is configured.</p>
  }
  return <p className="text-sm leading-7">Business email: <a className="border-b border-gold" href={`mailto:${email}`}>{email}</a></p>
}

export default function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  return (
    <>
      <PageHeader kicker="Contact" title="Tell us what you need supplied." lede="Wholesale, sourcing, import and export, supplier and general business enquiries all come through here." />
      <div className="mx-auto grid max-w-[1100px] gap-12 px-[7vw] py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <PhotoReveal className="mb-8 h-48">
            <SiteImage image={siteImages.partnerships.main} fill sizes="(max-width: 1024px) 86vw, 34vw" />
          </PhotoReveal>
          <Suspense fallback={<p className="text-sm">Loading contact details.</p>}><Details /></Suspense>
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
