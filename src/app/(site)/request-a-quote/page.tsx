import { Suspense } from "react"
import { QuoteForm } from "@/components/forms/public-forms"
import { PageHeader } from "@/components/layout/page-header"
import { SiteImage } from "@/components/media/site-image"
import { PhotoReveal } from "@/components/motion/photo-reveal"
import { Reveal } from "@/components/motion/reveal"
import { siteImages } from "@/config/site-images"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata("Request a Quote", "Request pricing or a sourcing proposal from Raz Global Supply.", "/request-a-quote")

export default function QuotePage({ searchParams }: { searchParams: Promise<{ type?: string; product?: string }> }) {
  return (
    <>
      <PageHeader kicker="Request a quote" title="Pricing that should be discussed, not guessed." lede="Use this form for wholesale quantities, products without a public price, and commercial terms that need to be agreed directly." />
      <div className="mx-auto grid max-w-[1100px] items-start gap-10 px-[7vw] py-16 lg:grid-cols-[0.7fr_1.3fr]">
        <Reveal>
          <figure>
            <PhotoReveal className="h-56 lg:h-80">
              <SiteImage image={siteImages.about.team} fill sizes="(max-width: 1024px) 86vw, 30vw" />
            </PhotoReveal>
            <figcaption className="mt-3 text-xs leading-6 text-[#8a929a]">Illustrative only. The form is the way to start a quote.</figcaption>
          </figure>
        </Reveal>
        <Reveal delay={80}>
          <Suspense fallback={<div className="h-40 animate-pulse bg-[#e7e4dc]" />}>
            <QuoteGate searchParams={searchParams} />
          </Suspense>
        </Reveal>
      </div>
    </>
  )
}

async function QuoteGate({ searchParams }: { searchParams: Promise<{ type?: string; product?: string }> }) {
  const params = await searchParams
  return (
    <>
      {params.product ? <p className="mb-6 text-sm">Regarding: {params.product}</p> : null}
      <QuoteForm defaultType={params.type} />
    </>
  )
}
