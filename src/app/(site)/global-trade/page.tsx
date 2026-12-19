import type { Metadata } from "next"
import Link from "next/link"
import { SiteImage } from "@/components/media/site-image"
import { PageHeader } from "@/components/layout/page-header"
import { PhotoReveal } from "@/components/motion/photo-reveal"
import { Reveal } from "@/components/motion/reveal"
import { Stagger } from "@/components/motion/stagger"
import { Button } from "@/components/ui/button"
import { siteImages } from "@/config/site-images"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata(
  "Global Trade",
  "International sourcing, import and export, and commercial coordination from Raz Global Supply.",
  "/global-trade",
)

const topics = [
  ["International sourcing", "Finding product opportunities and supply relationships that can serve a stated commercial requirement."],
  ["Import and export", "Connecting suppliers and buyers across borders when a trade opportunity is real and the terms can be agreed."],
  ["Supplier relationships", "A direct path for manufacturers and distributors to introduce what they can supply."],
  ["Commercial coordination", "Keeping the conversation, the specification and the commercial terms in one place."],
  ["Cross-border opportunities", "The company is interested in trade that is not limited to one domestic market."],
  ["Market expansion", "New markets are approached as business development, not as a published network of offices."],
]

export default function GlobalTradePage() {
  return (
    <>
      <PageHeader
        kicker="Global Trade"
        title="A worldwide outlook, stated carefully."
        lede="Raz Global Supply is based in North America and works with an international commercial horizon. This page describes that direction. It does not invent routes, offices, or owned transport."
      />
      <PhotoReveal className="h-[280px] sm:h-[420px] lg:h-[520px]">
        <SiteImage image={siteImages.hero.existingAlternative} fill sizes="100vw" positionClass="object-[62%_center] md:object-center" />
      </PhotoReveal>
      <div className="mx-auto grid max-w-[1440px] gap-16 px-[7vw] py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <Stagger className="grid gap-6 sm:grid-cols-2">
            {topics.map(([title, text]) => (
              <article key={title} className="lift-card h-full border border-[#d7d4cc] bg-white p-6">
                <h2 className="font-heading text-xl font-bold">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-[#5c6874]">{text}</p>
              </article>
            ))}
          </Stagger>
          <Reveal>
            <aside className="h-fit bg-navy p-6 text-white navy-grid">
              <h2 className="font-heading text-2xl font-bold">Discuss a trade enquiry</h2>
              <p className="mt-3 text-sm leading-7 text-[#d3dce4]">Customs brokerage, freight forwarding and regulatory advice are not claimed as services.</p>
              <Button variant="gold" className="mt-6" asChild><Link href="/request-a-quote?type=import-export">Request a quote</Link></Button>
            </aside>
          </Reveal>
        </div>

        <Reveal>
          <section>
            <div className="grid items-stretch gap-6 lg:grid-cols-[1.4fr_0.6fr]">
              <PhotoReveal className="aspect-[3/2]">
                <SiteImage image={siteImages.logistics.containerYardWide} fill sizes="(max-width: 1024px) 86vw, 62vw" />
              </PhotoReveal>
              <PhotoReveal className="aspect-[3/2] lg:aspect-auto lg:h-full" delay={80}>
                <SiteImage image={siteImages.logistics.containerYard} fill sizes="(max-width: 1024px) 86vw, 28vw" />
              </PhotoReveal>
            </div>
            <figcaption className="mt-3 text-xs leading-6 text-[#8a929a]">A container yard photographed as a picture of international goods movement, not as a company terminal.</figcaption>
          </section>
        </Reveal>

        <Reveal>
          <section className="grid items-center gap-10 bg-cream px-6 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
            <div>
              <h2 className="font-heading text-3xl font-bold">An outlook, not a route map</h2>
              <p className="mt-4 text-sm leading-8 text-[#5c6874]">The map is decorative. Its lines and places are not Raz Global Supply locations, customers, or established trade routes.</p>
            </div>
            <PhotoReveal className="aspect-[16/9]">
              <SiteImage image={siteImages.logistics.map} fill sizes="(max-width: 1024px) 80vw, 48vw" />
            </PhotoReveal>
          </section>
        </Reveal>
      </div>
    </>
  )
}
