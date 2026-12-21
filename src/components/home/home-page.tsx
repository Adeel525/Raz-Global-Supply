import Link from "next/link"
import { HeroScrollStage } from "@/components/home/hero-scroll-stage"
import { SiteImage } from "@/components/media/site-image"
import { PhotoReveal } from "@/components/motion/photo-reveal"
import { Reveal } from "@/components/motion/reveal"
import { Stagger } from "@/components/motion/stagger"
import { Button } from "@/components/ui/button"
import { siteImages } from "@/config/site-images"
import { company, principles, processSteps } from "@/content/site"

export function HomePage({ categories }: { categories: { name: string; slug: string; description: string | null }[] }) {
  return (
    <>
      <HeroScrollStage />

      <section className="bg-paper">
        <Reveal className="mx-auto grid max-w-[1440px] items-center gap-12 px-[7vw] py-24 lg:grid-cols-[0.9fr_1.1fr]">
          <PhotoReveal className="aspect-[16/10]">
            <SiteImage image={siteImages.about.team} fill sizes="(max-width: 1024px) 86vw, 42vw" />
          </PhotoReveal>
          <div>
            <p className="section-kicker text-[11px] font-bold tracking-[0.22em] text-[#a77d36] uppercase">Our Approach</p>
            <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-[-0.03em] md:text-5xl">Built on Integrity. Driven by Quality.</h2>
            <div className="mt-5 grid gap-4 text-sm leading-7 text-[#5c6874]">
              <p>We believe lasting commercial success begins with thoughtful decision-making, dependable products and responsible business practices.</p>
              <p>Our approach is guided by a commitment to quality, professionalism and creating long-term value for customers, suppliers and the markets we serve.</p>
            </div>
            <ul className="mt-8 border-t border-[#d7d8d7]">
              {principles.map((item) => (
                <li key={item.title} className="border-b border-[#d7d8d7] py-4">
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-[#5c6874]">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="bg-cream">
        <Reveal className="mx-auto grid max-w-[1440px] items-center gap-12 px-[7vw] py-24 lg:grid-cols-[0.72fr_1.28fr]">
          <PhotoReveal className="mx-auto aspect-[2/3] w-full max-w-sm">
            <SiteImage image={siteImages.ecommerce.operations} fill sizes="(max-width: 1024px) 70vw, 28vw" />
          </PhotoReveal>
          <div>
            <p className="section-kicker text-[11px] font-bold tracking-[0.22em] text-[#a77d36] uppercase">Our Process</p>
            <h2 className="mt-4 max-w-3xl font-heading text-4xl font-extrabold tracking-[-0.03em]">Our Process</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5c6874]">Our commercial approach combines research, procurement and distribution planning to identify and develop sustainable product opportunities.</p>
            <ol className="mt-12 grid gap-px bg-[#d7d4cc] sm:grid-cols-2">
              {processSteps.map((step) => (
                <li key={step.number} className="lift-card border border-transparent bg-cream p-6 hover:border-gold">
                  <p className="font-heading text-3xl text-[#a77d36]">{step.number}</p>
                  <h3 className="mt-6 font-heading text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#5c6874]">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-[1440px] px-[7vw] py-24">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="section-kicker text-[11px] font-bold tracking-[0.22em] text-[#a77d36] uppercase">05 / Catalogue</p>
              <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-[-0.03em]">Opportunities Across Product Categories.</h2>
            </div>
            <Button variant="gold" asChild>
              <Link href="/products">Explore Supply Opportunities</Link>
            </Button>
          </Reveal>
          {categories.length > 0 ? (
            <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <Link key={category.slug} href={`/products?category=${category.slug}`} className="lift-card block h-full border border-[#d7d4cc] bg-white p-6 hover:border-gold">
                  <h3 className="font-heading text-xl font-bold">{category.name}</h3>
                  {category.description ? <p className="mt-3 text-sm leading-7 text-[#5c6874]">{category.description}</p> : null}
                </Link>
              ))}
            </Stagger>
          ) : (
            <Reveal className="mt-10 border border-dashed border-[#c8c2b4] bg-white px-6 py-14">
              <p className="max-w-xl text-sm leading-7 text-[#5c6874]">Our product portfolio is evolving. Connect with our team to discuss your specific sourcing and supply requirements.</p>
            </Reveal>
          )}
        </div>
      </section>

      <section className="navy-grid border-t border-white/10 bg-[#071525] text-white">
        <div className="mx-auto max-w-[1200px] px-[7vw] py-12 lg:py-14">
          <Reveal className="grid items-center gap-6 sm:grid-cols-[200px_1fr] sm:gap-8">
            <PhotoReveal className="aspect-[4/5] w-full max-w-[200px]">
              <SiteImage image={siteImages.partnerships.deal} fill sizes="200px" quality={90} />
            </PhotoReveal>
            <div>
              <h2 className="max-w-xl font-heading text-3xl font-extrabold tracking-[-0.03em] md:text-4xl">Connect With RAZ Global Supply</h2>
              <p className="mt-3 max-w-lg text-sm leading-7 text-[#c5ced6]">For general business inquiries, product information or commercial correspondence, please contact our team.</p>
              <Button variant="gold" className="mt-5" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
      <p className="sr-only">{company.name}</p>
    </>
  )
}
