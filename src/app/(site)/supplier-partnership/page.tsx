import { SupplierForm } from "@/components/forms/public-forms"
import { PageHeader } from "@/components/layout/page-header"
import { SiteImage } from "@/components/media/site-image"
import { PhotoReveal } from "@/components/motion/photo-reveal"
import { Reveal } from "@/components/motion/reveal"
import { siteImages } from "@/config/site-images"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "Supplier Partnership",
  "Manufacturers, distributors and suppliers can introduce products to Raz Global Supply.",
  "/supplier-partnership",
)

export default function SupplierPage() {
  return (
    <>
      <PageHeader
        kicker="Suppliers"
        title="A direct door for legitimate supply."
        lede="Raz Global Supply welcomes enquiries from manufacturers, distributors and suppliers. Tell us what you can offer and where you operate."
      />
      <div className="mx-auto grid max-w-[1100px] items-start gap-10 px-[7vw] py-16 lg:grid-cols-[0.72fr_1.28fr]">
        <Reveal>
          <figure>
            <PhotoReveal className="aspect-[4/5]">
              <SiteImage image={siteImages.partnerships.supplier} fill sizes="(max-width: 1024px) 86vw, 32vw" />
            </PhotoReveal>
            <figcaption className="mt-3 text-xs leading-6 text-[#8a929a]">An illustrative meeting. The people shown are not Raz Global Supply partners.</figcaption>
          </figure>
        </Reveal>
        <Reveal delay={80}>
          <SupplierForm />
        </Reveal>
      </div>
    </>
  )
}
