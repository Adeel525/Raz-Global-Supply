import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { SiteImage } from "@/components/media/site-image"
import { PhotoReveal } from "@/components/motion/photo-reveal"
import { Reveal } from "@/components/motion/reveal"
import { Stagger } from "@/components/motion/stagger"
import { Button } from "@/components/ui/button"
import { siteImages } from "@/config/site-images"
import { capabilities, company, pathways, principles, processSteps } from "@/content/site"

const capabilityImages = [
  siteImages.capabilities.distribution,
  siteImages.capabilities.maritime,
  siteImages.capabilities.sourcing,
  siteImages.capabilities.ecommerce,
] as const

const capabilityFrames = [
  "lg:col-span-7 aspect-[16/10]",
  "lg:col-span-5 aspect-[4/5] lg:aspect-auto lg:min-h-full",
  "lg:col-span-5 aspect-[4/3] lg:min-h-full",
  "lg:col-span-7 aspect-[16/9] lg:aspect-auto lg:min-h-full",
] as const

export function HomePage({ categories }: { categories: { name: string; slug: string; description: string | null }[] }) {
  return (
    <>
      <section className="relative bg-navy text-white min-[1440px]:grid min-[1440px]:overflow-hidden">
        <div className="hero-photo relative min-[1440px]:col-start-1 min-[1440px]:row-start-1 min-[1440px]:self-start">
          <SiteImage
            image={siteImages.hero.main}
            priority
            sizes="100vw"
            fit="contain"
            className="hero-photo-image block h-auto w-full"
          />
          <div className="hero-photo-veil" aria-hidden="true" />
        </div>
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(5,14,25,0.88)_0%,rgba(5,17,30,0.55)_38%,rgba(5,17,30,0.18)_72%),linear-gradient(180deg,rgba(5,14,25,0.28),transparent_28%,rgba(5,14,25,0.45))] min-[1440px]:block" />
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-center px-[7vw] py-12 min-[1440px]:col-start-1 min-[1440px]:row-start-1 min-[1440px]:py-0 min-[1440px]:pt-12 min-[1440px]:pb-16">
          <p className="hero-enter flex items-center gap-3 text-[11px] font-bold tracking-[0.24em] text-gold">
            <span className="gold-rule bg-gold" aria-hidden="true" />
            TRADE WITHOUT BORDERS
          </p>
          <h1 className="hero-enter hero-enter-1 mt-6 max-w-3xl font-heading text-[3.1rem] leading-[1.02] font-extrabold tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            Moving Business <span className="text-gold">Forward.</span>
            <span className="block">Across Markets.</span>
          </h1>
          <p className="hero-enter hero-enter-2 mt-6 max-w-md text-sm leading-7 text-[#d3dce4] md:text-[15px]">
            Connecting products, suppliers and opportunities through considered sourcing, wholesale distribution and international trade.
          </p>
          <div className="hero-enter hero-enter-3 mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <Button variant="gold" asChild>
              <Link href="/contact">Discuss a Partnership <ArrowUpRight /></Link>
            </Button>
            <Link href="/capabilities" className="group text-[11px] font-bold tracking-[0.14em] text-white uppercase">
              Explore Our Capabilities <ArrowDown className="ml-2 inline size-3.5 text-gold transition-transform duration-500 group-hover:translate-y-1" />
            </Link>
          </div>
        </div>
        <div className="hero-enter hero-enter-4 relative z-10 flex justify-between px-[7vw] pb-6 text-[9px] tracking-[0.18em] text-[#c1cbd4] uppercase min-[1440px]:absolute min-[1440px]:right-[7vw] min-[1440px]:bottom-6 min-[1440px]:left-[7vw] min-[1440px]:px-0 min-[1440px]:pb-0">
          <span>North America based</span>
          <span className="hidden sm:inline">Built for global commerce</span>
        </div>
      </section>

      <section className="bg-cream">
        <Reveal className="mx-auto grid max-w-[1440px] items-center gap-10 px-[7vw] py-24 lg:grid-cols-[0.9fr_1.1fr] lg:py-32">
          <PhotoReveal className="aspect-[16/11] bg-[#e7e2d8]">
            <SiteImage image={siteImages.about.reception} fill sizes="(max-width: 1024px) 86vw, 40vw" />
          </PhotoReveal>
          <div>
            <p className="section-kicker text-[11px] font-bold tracking-[0.22em] text-[#a77d36] uppercase">01 / Who we are</p>
            <h2 className="mt-4 max-w-3xl font-heading text-3xl leading-[1.15] font-extrabold tracking-[-0.03em] md:text-5xl">
              Trade Is More Than Moving Goods. <span className="text-[#8a929a]">It Is Creating Connections That Move Business Forward.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-8 text-[#5c6874]">
              Raz Global Supply is a North America-based wholesale distribution and e-commerce company involved in sourcing, procurement, product distribution, import and export. The business is organised for a worldwide outlook, so new categories, suppliers and markets can be added without rebuilding the company around a single product line.
            </p>
            <p className="mt-4 text-xs leading-6 text-[#8a929a]">The interior photograph is illustrative. It is not a Raz Global Supply office.</p>
            <Link href="/about" className="mt-6 inline-block border-b border-[#b58d4d] pb-2 text-xs font-bold tracking-[0.08em] uppercase">
              About the company <span className="text-[#a77d36]">↗</span>
            </Link>
          </div>
        </Reveal>
      </section>

      <section id="capabilities" className="navy-grid bg-navy text-white">
        <div className="mx-auto max-w-[1440px] px-[7vw] py-24">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="section-kicker text-[11px] font-bold tracking-[0.22em] text-gold uppercase">02 / What we do</p>
              <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-[-0.03em] md:text-5xl">One partner. Multiple possibilities.</h2>
            </div>
            <p className="max-w-xs text-sm leading-7 text-[#aeb9c5]">Four commercial paths, held in one supply relationship.</p>
          </Reveal>
          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            {capabilities.map((item, index) => (
              <Reveal key={item.number} delay={index * 80} className={capabilityFrames[index]}>
                <article className="group relative h-full overflow-hidden bg-[#0c2035]">
                  <PhotoReveal className="absolute inset-0" delay={index * 80}>
                    <SiteImage image={capabilityImages[index]} fill sizes="(max-width: 1024px) 86vw, 50vw" className="transition-transform duration-500 group-hover:scale-[1.03]" />
                  </PhotoReveal>
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,21,37,0.05)_20%,rgba(7,21,37,0.88)_100%)] transition-opacity duration-500 group-hover:opacity-90" />
                  <div className="absolute inset-0 bg-navy/0 transition-colors duration-500 group-hover:bg-navy/20" />
                  <div className="relative z-10 flex h-full min-h-72 flex-col justify-end p-6">
                    <p className="text-[11px] tracking-[0.16em] text-gold">{item.number}</p>
                    <h3 className="mt-3 font-heading text-2xl font-bold tracking-[-0.03em]">{item.title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-7 text-[#d5dee6]">{item.summary}</p>
                    <Link href={item.href} className="mt-5 inline-flex text-gold transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" aria-label={`Read about ${item.title}`}>
                      <ArrowUpRight />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <Reveal className="mx-auto grid max-w-[1440px] items-center gap-12 px-[7vw] py-24 lg:grid-cols-[0.9fr_1.1fr]">
          <PhotoReveal className="aspect-[16/10]">
            <SiteImage image={siteImages.about.team} fill sizes="(max-width: 1024px) 86vw, 42vw" />
          </PhotoReveal>
          <div>
            <p className="section-kicker text-[11px] font-bold tracking-[0.22em] text-[#a77d36] uppercase">03 / How we think</p>
            <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-[-0.03em] md:text-5xl">Grounded in Business. Oriented to the World.</h2>
            <ul className="mt-8 border-t border-[#d7d8d7]">
              {principles.map((item) => (
                <li key={item.number} className="border-b border-[#d7d8d7] py-4">
                  <p className="text-sm font-semibold"><span className="mr-4 text-[11px] text-[#a77d36]">{item.number}</span>{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-[#5c6874]">{item.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-6 text-[#8a929a]">The photograph shows a planning conversation. It does not depict Raz Global Supply staff.</p>
          </div>
        </Reveal>
      </section>

      <section className="bg-cream">
        <Reveal className="mx-auto grid max-w-[1440px] items-center gap-12 px-[7vw] py-24 lg:grid-cols-[0.72fr_1.28fr]">
          <PhotoReveal className="mx-auto aspect-[2/3] w-full max-w-sm">
            <SiteImage image={siteImages.ecommerce.operations} fill sizes="(max-width: 1024px) 70vw, 28vw" />
          </PhotoReveal>
          <div>
            <p className="section-kicker text-[11px] font-bold tracking-[0.22em] text-[#a77d36] uppercase">04 / Operating framework</p>
            <h2 className="mt-4 max-w-3xl font-heading text-4xl font-extrabold tracking-[-0.03em]">How a supply conversation is intended to move.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5c6874]">This is the company’s intended operating framework. It describes how an engagement is approached, not a claim that every stage is already active in every market.</p>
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

      <section className="navy-grid bg-navy text-white">
        <Reveal className="mx-auto grid max-w-[1200px] items-center gap-8 px-[7vw] py-14 lg:grid-cols-[1fr_1fr] lg:py-16">
          <div>
            <p className="section-kicker text-[11px] font-bold tracking-[0.22em] text-gold uppercase">06 / Markets</p>
            <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-[-0.03em] md:text-5xl">Connecting Opportunities Across Markets.</h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-[#d3dce4]">International sourcing, import and export, and commercial coordination are part of the business. The photograph shows a container terminal. It is not a claim of owned vessels, warehouses, or fixed trade routes.</p>
            <Button variant="light" className="mt-8" asChild>
              <Link href="/global-trade">View global trade</Link>
            </Button>
          </div>
          <PhotoReveal className="aspect-[3/2]">
            <SiteImage image={siteImages.logistics.terminal} fill sizes="(max-width: 1024px) 86vw, 46vw" />
          </PhotoReveal>
        </Reveal>
      </section>

      <section className="navy-grid border-t border-white/10 bg-[#071525] text-white">
        <div className="mx-auto max-w-[1200px] px-[7vw] py-12 lg:py-14">
          <Reveal className="grid items-center gap-6 sm:grid-cols-[200px_1fr] sm:gap-8">
            <PhotoReveal className="aspect-[4/5] w-full max-w-[200px]">
              <SiteImage image={siteImages.partnerships.deal} fill sizes="200px" quality={90} />
            </PhotoReveal>
            <div>
              <h2 className="max-w-xl font-heading text-3xl font-extrabold tracking-[-0.03em] md:text-4xl">Let&apos;s Build the Right Supply Relationship.</h2>
              <p className="mt-3 max-w-lg text-sm leading-7 text-[#c5ced6]">Wholesale buyers, suppliers, and commercial partners can start from the path that fits.</p>
              <Button variant="gold" className="mt-5" asChild>
                <Link href="/contact?topic=partnership">Start a Conversation</Link>
              </Button>
            </div>
          </Reveal>
          <Stagger className="mt-8 grid gap-3 md:grid-cols-3">
            {pathways.map((path) => (
              <article key={path.title} className="lift-card h-full border border-white/15 px-4 py-4 hover:border-gold">
                <h3 className="font-heading text-lg font-bold">{path.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-[#c5ced6]">{path.text}</p>
                <Link href={path.href} className="mt-3 inline-block text-xs font-bold tracking-[0.12em] text-gold uppercase">{path.cta} ↗</Link>
              </article>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="navy-grid border-t border-white/10 bg-navy text-white">
        <Reveal className="mx-auto flex max-w-[1200px] flex-col gap-5 px-[7vw] py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-heading text-3xl font-extrabold tracking-[-0.03em]">Have a supply opportunity in mind?</h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-[#d3dce4]">Tell us what you are looking for. Enquiries from businesses, suppliers and potential partners are welcome.</p>
          </div>
          <Button variant="light" asChild>
            <Link href="/contact">Contact Raz Global Supply</Link>
          </Button>
        </Reveal>
      </section>
      <p className="sr-only">{company.name}</p>
    </>
  )
}
