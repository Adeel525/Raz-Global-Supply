"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"
import { SiteImage } from "@/components/media/site-image"
import { PhotoReveal } from "@/components/motion/photo-reveal"
import { Reveal } from "@/components/motion/reveal"
import { siteImages } from "@/config/site-images"
import { homeCapabilities } from "@/content/site"
import type { EarthPose } from "@/components/home/earth-canvas"

const EarthCanvas = dynamic(() => import("@/components/home/earth-canvas"), { ssr: false })

const capabilityImages = [
  siteImages.capabilities.sourcing,
  siteImages.capabilities.distribution,
  siteImages.capabilities.ecommerce,
] as const

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas")
    return Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
  } catch {
    return false
  }
}

export function HeroScrollStage() {
  const trackRef = useRef<HTMLDivElement>(null)
  const poseRef = useRef<EarthPose>({ progress: 0, intro: 0, opacity: 0, mobile: false })
  const activeRef = useRef(false)
  const [mode, setMode] = useState<"pending" | "globe" | "static">("pending")

  const failGlobe = useCallback(() => setMode("static"), [])

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")

    const syncMode = () => {
      if (reduce.matches || !canUseWebGL()) {
        setMode("static")
        activeRef.current = false
        return
      }
      setMode("globe")
    }

    syncMode()
    reduce.addEventListener("change", syncMode)
    return () => reduce.removeEventListener("change", syncMode)
  }, [])

  useEffect(() => {
    if (mode !== "globe") return
    const track = trackRef.current
    if (!track) return

    let frame = 0
    let running = true
    const update = () => {
      const rect = track.getBoundingClientRect()
      const total = Math.max(track.offsetHeight - window.innerHeight, 1)
      const progress = clamp(-rect.top / total)
      const header = document.querySelector(".sticky.top-0")
      const headerH = header instanceof HTMLElement ? header.offsetHeight : 0
      const photoEl = track.querySelector(".hero-photo")
      const runway = track.querySelector(".hero-dissolve-runway")
      const spacer = track.querySelector(".hero-scroll-spacer")
      const spacerH = spacer instanceof HTMLElement ? Math.max(spacer.offsetHeight, 1) : 1
      const runwayTop = runway instanceof HTMLElement ? runway.getBoundingClientRect().top : headerH
      const intro = clamp((headerH - runwayTop) / spacerH)
      const melt = smoothstep(0.04, 0.46, intro)
      const copy = 1 - smoothstep(0.02, 0.28, intro)
      const photo = 1 - smoothstep(0.18, 0.88, intro)
      const blur = 0
      const globe = smoothstep(0.1, 0.7, intro) * (1 - smoothstep(0.92, 1, progress))
      const mobile = window.innerWidth <= 900
      const canPin = photoEl instanceof HTMLElement && photoEl.offsetHeight <= window.innerHeight - headerH + 12

      poseRef.current = { progress, intro, opacity: globe, mobile }
      activeRef.current = rect.bottom > 0 && rect.top < window.innerHeight

      track.dataset.heroPin = canPin ? "on" : "off"
      track.dataset.heroLive = copy > 0.04 || photo > 0.04 ? "on" : "off"
      track.style.setProperty("--hero-header-offset", `${headerH}px`)
      track.style.setProperty("--hero-progress", progress.toFixed(4))
      track.style.setProperty("--hero-photo-opacity", photo.toFixed(4))
      track.style.setProperty("--hero-copy-opacity", copy.toFixed(4))
      track.style.setProperty("--hero-globe-opacity", globe.toFixed(4))
      track.style.setProperty("--hero-photo-blur", blur.toFixed(4))
      track.style.setProperty("--hero-melt", melt.toFixed(4))
    }

    const loop = () => {
      if (!running) return
      update()
      frame = window.requestAnimationFrame(loop)
    }

    const onViewportChange = () => update()
    loop()
    window.addEventListener("resize", onViewportChange)
    window.visualViewport?.addEventListener("resize", onViewportChange)
    return () => {
      running = false
      window.cancelAnimationFrame(frame)
      window.removeEventListener("resize", onViewportChange)
      window.visualViewport?.removeEventListener("resize", onViewportChange)
    }
  }, [mode])

  const globeOn = mode === "globe"

  return (
    <div
      ref={trackRef}
      className="hero-scroll-track"
      data-globe={globeOn ? "on" : "off"}
    >
      {globeOn ? (
        <div className="hero-globe-pin" aria-hidden="true">
          <EarthCanvas poseRef={poseRef} activeRef={activeRef} onFail={failGlobe} />
        </div>
      ) : null}

      <div className="hero-scroll-content">
        <div className="hero-dissolve-runway">
        <section className="hero-stage-panel relative bg-navy text-white lg:grid lg:overflow-hidden">
          <div className="hero-photo relative lg:col-start-1 lg:row-start-1 lg:self-start">
            <div className="hero-photo-frame relative w-full">
              <SiteImage
                image={siteImages.hero.main}
                priority
                fill
                sizes="100vw"
                fit="cover"
                className="hero-photo-image"
              />
              <div className="hero-photo-veil" aria-hidden="true" />
              <div className="hero-photo-melt" aria-hidden="true" />
            </div>
          </div>
          <div className="hero-photo-shade absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(7,21,37,0.60)_0%,rgba(7,21,37,0.38)_32%,rgba(7,21,37,0.14)_52%,transparent_70%),linear-gradient(180deg,rgba(7,21,37,0.08),transparent_28%,rgba(7,21,37,0.12))] lg:block" />
          <div className="hero-copy-layer">
          <div className="hero-copy relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-center px-[7vw] py-12 lg:col-start-1 lg:row-start-1 lg:py-0 lg:pt-10 lg:pb-14 min-[1440px]:pt-12 min-[1440px]:pb-16">
            <h1 className="hero-enter max-w-3xl font-heading text-[3.1rem] leading-[1.02] font-extrabold tracking-[-0.045em] sm:text-6xl lg:text-[3.6rem] min-[1440px]:text-7xl">
              Connecting Markets.
              <span className="mt-2 block text-gold">Delivering Possibilities.</span>
            </h1>
            <p className="hero-enter hero-enter-2 mt-6 max-w-xl text-sm leading-7 text-[#d3dce4] md:text-[15px]">
              RAZ Global Supply is a U.S.-based wholesale distribution and e-commerce company focused on connecting quality products with commercial opportunities across the United States and Canada.
            </p>
            <div className="hero-enter hero-enter-3 mt-8">
              <Link href="/capabilities" className="group text-[11px] font-bold tracking-[0.14em] text-white uppercase">
                Explore Our Capabilities <ArrowDown className="ml-2 inline size-3.5 text-gold transition-transform duration-500 group-hover:translate-y-1" />
              </Link>
            </div>
          </div>
          <div className="hero-copy hero-enter hero-enter-4 relative z-10 flex justify-between px-[7vw] pb-6 text-[9px] tracking-[0.18em] text-[#c1cbd4] uppercase lg:absolute lg:right-[7vw] lg:bottom-6 lg:left-[7vw] lg:px-0 lg:pb-0">
            <span>North America based</span>
            <span className="hidden sm:inline">Built for global commerce</span>
          </div>
          </div>
        </section>

        <div className="hero-scroll-spacer" aria-hidden="true" />
        </div>

        <section className="hero-overlay-section hero-overlay-about bg-cream">
          <Reveal className="mx-auto max-w-[1440px] px-[7vw] py-24 lg:py-32">
            <p className="section-kicker text-[11px] font-bold tracking-[0.22em] text-[#a77d36] uppercase">About RAZ Global Supply.</p>
            <h2 className="mt-4 max-w-3xl font-heading text-3xl leading-[1.15] font-extrabold tracking-[-0.03em] md:text-5xl">
              Global Perspective. North American Focus.
            </h2>
            <div className="hero-overlay-copy mt-6 grid max-w-3xl gap-4 text-sm leading-8 text-[#5c6874]">
              <p>RAZ Global Supply is a U.S.-based wholesale distribution and e-commerce company with an international sourcing perspective and a defined focus on the North American market.</p>
              <p>Our business approach combines market insight, responsible procurement and thoughtful product selection to identify commercial opportunities across diverse industries.</p>
              <p>Based in the Greater Chicago area, we are committed to building a diversified product portfolio guided by quality, integrity and long-term value.</p>
            </div>
            <Link href="/about" className="hero-overlay-link mt-6 inline-block border-b border-[#b58d4d] pb-2 text-xs font-bold tracking-[0.08em] uppercase">
              About the company <span className="text-[#a77d36]">↗</span>
            </Link>
          </Reveal>
        </section>

        <section id="capabilities" className="hero-overlay-section navy-grid bg-navy text-white">
          <div className="mx-auto max-w-[1440px] px-[7vw] py-24">
            <Reveal>
              <p className="section-kicker text-[11px] font-bold tracking-[0.22em] text-gold uppercase">What we do</p>
              <h2 className="mt-4 max-w-3xl font-heading text-4xl font-extrabold tracking-[-0.03em] md:text-5xl">Integrated Capabilities. Diverse Opportunities.</h2>
              <p className="mt-5 max-w-3xl text-sm leading-7 text-[#aeb9c5]">
                Our business brings together global sourcing, wholesale distribution and e-commerce through a market-driven approach focused on product quality, commercial value and sustainable growth.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              {homeCapabilities.map((item, index) => (
                <Reveal key={item.number} delay={index * 80} className="h-full">
                  <article className="group relative h-full min-h-[28rem] overflow-hidden bg-[#0c2035]">
                    <PhotoReveal className="absolute inset-0" delay={index * 80}>
                      <SiteImage image={capabilityImages[index]} fill sizes="(max-width: 1024px) 86vw, 30vw" className="transition-transform duration-500 group-hover:scale-[1.03]" />
                    </PhotoReveal>
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,21,37,0.05)_20%,rgba(7,21,37,0.88)_100%)] transition-opacity duration-500 group-hover:opacity-90" />
                    <div className="absolute inset-0 bg-navy/0 transition-colors duration-500 group-hover:bg-navy/20" />
                    <div className="relative z-10 flex h-full min-h-[28rem] flex-col justify-end p-6">
                      <p className="text-[11px] tracking-[0.16em] text-gold">{item.number}</p>
                      <h3 className="mt-3 font-heading text-2xl font-bold tracking-[-0.03em]">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#d5dee6]">{item.summary}</p>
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

        <section className="hero-overlay-section navy-grid bg-navy text-white">
          <Reveal className="mx-auto grid max-w-[1200px] items-center gap-8 px-[7vw] py-14 lg:grid-cols-[1fr_1fr] lg:py-16">
            <div>
              <p className="section-kicker text-[11px] font-bold tracking-[0.22em] text-gold uppercase">OUR MARKET FOCUS</p>
              <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-[-0.03em] md:text-5xl">International Sourcing. North American Markets.</h2>
              <div className="mt-6 grid max-w-xl gap-4 text-sm leading-7 text-[#d3dce4]">
                <p>Strategically based in the Greater Chicago area, RAZ Global Supply maintains an international sourcing perspective with a defined commercial focus on the United States and Canada.</p>
                <p>Our approach combines an understanding of global product opportunities with consideration of North American market needs, customer expectations and applicable requirements.</p>
              </div>
            </div>
            <PhotoReveal className="aspect-[3/2]">
              <SiteImage image={siteImages.logistics.terminal} fill sizes="(max-width: 1024px) 86vw, 46vw" />
            </PhotoReveal>
          </Reveal>
        </section>

        <div className="hero-scroll-spacer hero-scroll-spacer-end" aria-hidden="true" />
      </div>
      <p className="sr-only">Earth imagery courtesy of NASA Goddard Space Flight Center Blue Marble. No NASA endorsement is implied.</p>
    </div>
  )
}
