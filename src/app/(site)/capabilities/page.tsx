import type { Metadata } from "next"
import { SiteImage } from "@/components/media/site-image"
import { PageHeader } from "@/components/layout/page-header"
import { PhotoReveal } from "@/components/motion/photo-reveal"
import { Reveal } from "@/components/motion/reveal"
import { Stagger } from "@/components/motion/stagger"
import { siteImages } from "@/config/site-images"
import { capabilities } from "@/content/site"
import { pageMetadata } from "@/lib/metadata"
import type { SiteImageAsset } from "@/config/site-images"

export const metadata: Metadata = pageMetadata(
  "Our Capabilities",
  "Global sourcing, wholesale distribution, and e-commerce from Raz Global Supply.",
  "/capabilities",
)

const groups: {
  id: string
  content: (typeof capabilities)[number]
  primary: SiteImageAsset
  supporting: SiteImageAsset[]
  band?: SiteImageAsset
}[] = [
  {
    id: "global-sourcing",
    content: capabilities[0],
    primary: siteImages.capabilities.sourcing,
    supporting: [siteImages.capabilities.workspace, siteImages.capabilities.inspection],
  },
  {
    id: "wholesale-distribution",
    content: capabilities[1],
    primary: siteImages.capabilities.distribution,
    supporting: [siteImages.capabilities.palletStorage, siteImages.capabilities.forkliftPortrait],
    band: siteImages.capabilities.warehouseBand,
  },
  {
    id: "ecommerce",
    content: capabilities[2],
    primary: siteImages.capabilities.ecommerce,
    supporting: [siteImages.ecommerce.packaging, siteImages.ecommerce.delivery],
  },
]

export default function CapabilitiesPage() {
  return (
    <>
      <PageHeader
        kicker="Our Capabilities"
        title="Integrated Capabilities. Diverse Opportunities."
        lede="Our business brings together global sourcing, wholesale distribution and e-commerce through a market-driven approach focused on product quality, commercial value and sustainable growth."
      />
      <div className="mx-auto grid max-w-[1440px] gap-20 px-[7vw] py-20">
        {groups.map((group) => (
          <Reveal key={group.id}>
            <article id={group.id} className="border-t border-[#d7d4cc] pt-10">
              <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr]">
                <div>
                  <p className="font-heading text-4xl text-[#a77d36]">{group.content.number}</p>
                  <h2 className="mt-4 font-heading text-3xl font-bold">{group.content.title}</h2>
                  <p className="mt-4 max-w-xl text-sm leading-8 text-[#5c6874]">{group.content.detail}</p>
                </div>
                <PhotoReveal className="aspect-[3/2]">
                  <SiteImage image={group.primary} fill sizes="(max-width: 1024px) 86vw, 46vw" />
                </PhotoReveal>
              </div>
              <Stagger className="mt-6 grid items-stretch gap-4 sm:grid-cols-2">
                {group.supporting.map((image, index) => (
                  <PhotoReveal key={image.src} className="aspect-[3/2]" delay={index * 80}>
                    <SiteImage image={image} fill sizes="(max-width: 640px) 86vw, 42vw" />
                  </PhotoReveal>
                ))}
              </Stagger>
              {group.band ? (
                <PhotoReveal className="mt-6 aspect-[3/1]">
                  <SiteImage image={group.band} fill sizes="86vw" />
                </PhotoReveal>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </>
  )
}
