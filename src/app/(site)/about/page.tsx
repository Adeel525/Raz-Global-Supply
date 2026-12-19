import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SiteImage } from "@/components/media/site-image"
import { PageHeader } from "@/components/layout/page-header"
import { PhotoReveal } from "@/components/motion/photo-reveal"
import { Reveal } from "@/components/motion/reveal"
import { Stagger } from "@/components/motion/stagger"
import { Button } from "@/components/ui/button"
import { siteImages } from "@/config/site-images"
import { about } from "@/content/site"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata(
  "About Us",
  "Raz Global Supply is a U.S.-based company in Illinois, focused on domestic and international sourcing, wholesale, and distribution for the United States and Canada.",
  "/about",
)

export default function AboutPage() {
  return (
    <>
      <PageHeader kicker="About Us" title={about.title} lede={about.lede} />
      <article className="mx-auto grid max-w-[1440px] gap-20 px-[7vw] py-20">
        <Reveal>
          <section className="grid items-center gap-10 lg:grid-cols-2">
            <div className="max-w-xl">
              <h2 className="font-heading text-3xl font-bold">Who We Are</h2>
              <div className="mt-4 grid gap-4">
                {about.who.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-8 text-[#5c6874]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <figure>
              <PhotoReveal className="aspect-[16/10]">
                <SiteImage image={siteImages.about.reception} fill sizes="(max-width: 1024px) 86vw, 44vw" />
              </PhotoReveal>
              <figcaption className="mt-3 text-xs leading-6 text-[#8a929a]">An illustrative interior. It is not a Raz Global Supply office.</figcaption>
            </figure>
          </section>
        </Reveal>

        <section>
          <Reveal>
            <h2 className="font-heading text-3xl font-bold">What We Do</h2>
          </Reveal>
          <Stagger className="mt-8 grid gap-4 lg:grid-cols-3">
            {about.work.map((item, index) => (
              <div key={item.title} className="lift-card h-full border border-[#d7d4cc] bg-white p-6">
                <p className="font-heading text-2xl text-[#a77d36]">0{index + 1}</p>
                <h3 className="mt-4 font-heading text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#5c6874]">{item.text}</p>
              </div>
            ))}
          </Stagger>
        </section>

        <Reveal>
          <section className="grid gap-6 md:grid-cols-2">
            <div className="lift-card border border-[#d7d4cc] bg-white p-8">
              <h2 className="text-[11px] font-bold tracking-[0.18em] text-[#a77d36] uppercase">Our Mission</h2>
              <p className="mt-4 font-heading text-2xl leading-snug font-bold">{about.mission}</p>
              <p className="mt-4 text-sm leading-7 text-[#5c6874]">{about.missionNote}</p>
            </div>
            <div className="navy-grid bg-navy p-8 text-white">
              <h2 className="text-[11px] font-bold tracking-[0.18em] text-gold uppercase">Our Vision</h2>
              <p className="mt-4 font-heading text-2xl leading-snug font-bold">{about.vision}</p>
            </div>
          </section>
        </Reveal>

        <section>
          <Reveal>
            <h2 className="font-heading text-3xl font-bold">Our Core Values</h2>
          </Reveal>
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {about.values.map((value) => (
              <div key={value.title} className="lift-card h-full border border-[#d7d4cc] bg-white p-5">
                <h3 className="font-heading text-lg font-bold">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#5c6874]">{value.text}</p>
              </div>
            ))}
          </Stagger>
        </section>

        <Reveal>
          <section className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="section-kicker text-[11px] font-bold tracking-[0.18em] text-[#a77d36] uppercase">Our Market Focus</p>
              <h2 className="mt-3 font-heading text-3xl font-bold">{about.marketTitle}</h2>
              <div className="mt-4 grid gap-4">
                {about.market.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-8 text-[#5c6874]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <PhotoReveal className="aspect-[4/3]">
              <SiteImage image={siteImages.about.northAmerica} fill sizes="(max-width: 1024px) 86vw, 50vw" />
            </PhotoReveal>
          </section>
        </Reveal>

        <Reveal>
          <section className="grid items-center gap-10 border-t border-[#d7d4cc] pt-16 lg:grid-cols-[1.15fr_0.85fr]">
            <figure>
              <PhotoReveal className="aspect-[3/2]">
                <SiteImage image={siteImages.about.meeting} fill sizes="(max-width: 1024px) 86vw, 48vw" />
              </PhotoReveal>
              <figcaption className="mt-3 text-xs leading-6 text-[#8a929a]">An illustrative meeting. The people shown are not Raz Global Supply staff.</figcaption>
            </figure>
            <div>
              <h2 className="font-heading text-3xl font-bold">Our Commitment</h2>
              <div className="mt-4 grid gap-4">
                {about.commitmentIntro.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-8 text-[#5c6874]">
                    {paragraph}
                  </p>
                ))}
              </div>
              <ul className="mt-4 grid gap-2 text-sm leading-7 text-[#5c6874]">
                {about.commitments.map((item) => (
                  <li key={item} className="border-l-2 border-[#a77d36] pl-3">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-8 text-[#5c6874]">{about.commitmentClose}</p>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="navy-grid bg-navy px-8 py-12 text-white md:px-12">
            <h2 className="font-heading text-3xl font-bold">{about.connectTitle}</h2>
            <div className="mt-4 grid max-w-2xl gap-4">
              {about.connect.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-7 text-[#d3dce4]">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button variant="gold" asChild>
                <Link href="/supplier-partnership">
                  Partner With Us <ArrowUpRight />
                </Link>
              </Button>
              <Button variant="light" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </section>
        </Reveal>
      </article>
    </>
  )
}
