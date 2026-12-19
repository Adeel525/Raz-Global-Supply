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
  "Wholesale distribution, global sourcing, procurement, import and export, and e-commerce from Raz Global Supply.",
  "/capabilities",
)

const groups: {
  id: string
  content: (typeof capabilities)[number]
  note: string
  primary: SiteImageAsset
  supporting: SiteImageAsset[]
  band?: SiteImageAsset
}[] = [
  {
    id: "wholesale-distribution",
    content: capabilities[0],
    note: "These warehouse photographs illustrate distribution. They are not Raz Global Supply facilities.",
    primary: siteImages.capabilities.distribution,
    supporting: [siteImages.capabilities.palletStorage, siteImages.capabilities.forkliftPortrait],
    band: siteImages.capabilities.warehouseBand,
  },
  {
    id: "import-and-export",
    content: capabilities[1],
    note: "Maritime and air photographs show transport contexts. They do not mean the company owns vessels, or that air freight is its only method.",
    primary: siteImages.capabilities.maritime,
    supporting: [siteImages.capabilities.cargoShip, siteImages.capabilities.crane, siteImages.capabilities.airCargo],
  },
  {
    id: "global-sourcing",
    content: capabilities[2],
    note: "The machinery and measurement photographs are illustrative sourcing environments. Raz Global Supply does not claim to own a factory or a testing laboratory.",
    primary: siteImages.capabilities.sourcing,
    supporting: [siteImages.capabilities.inspection, siteImages.capabilities.workspace],
  },
  {
    id: "ecommerce",
    content: capabilities[3],
    note: "Packaging and a delivery van illustrate how goods move toward a buyer. The vehicle is not company-owned.",
    primary: siteImages.capabilities.ecommerce,
    supporting: [siteImages.ecommerce.packaging, siteImages.ecommerce.delivery],
  },
]

export default function CapabilitiesPage() {
  return (
    <>
      <PageHeader
        kicker="Our Capabilities"
        title="Commercial capability, without a single-category costume."
        lede="Four ways Raz Global Supply can work with a buyer, a supplier, or a trading partner. Each one is described as a commercial activity, not as a claim of owned infrastructure."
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
                  <p className="mt-4 text-xs leading-6 text-[#8a929a]">{group.note}</p>
                </div>
                <PhotoReveal className="aspect-[3/2]">
                  <SiteImage image={group.primary} fill sizes="(max-width: 1024px) 86vw, 46vw" />
                </PhotoReveal>
              </div>
              <Stagger className={`mt-6 grid items-stretch gap-4 ${group.supporting.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                {group.supporting.map((image, index) => (
                  <PhotoReveal key={image.src} className="aspect-[3/2]" delay={index * 80}>
                    <SiteImage
                      image={image}
                      fill
                      sizes={group.supporting.length > 2 ? "(max-width: 640px) 86vw, 28vw" : "(max-width: 640px) 86vw, 42vw"}
                    />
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
