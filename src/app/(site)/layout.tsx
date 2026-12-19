import { Suspense } from "react"
import { connection } from "next/server"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { SitePageTransition } from "@/components/motion/site-page-transition"
import { company } from "@/content/site"
import { cartCount, readCartRequests } from "@/lib/cart-store"
import { isDatabaseConfigured } from "@/lib/db"
import { siteUrl } from "@/lib/metadata"
import { getSettings } from "@/lib/settings"

async function ChromeHeader() {
  await connection()
  const commerceEnabled = isDatabaseConfigured()
  const count = commerceEnabled ? cartCount(await readCartRequests()) : 0
  return (
    <>
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-gold focus:px-3 focus:py-2">
        Skip to content
      </a>
      <SiteHeader commerceEnabled={commerceEnabled} cartCount={count} />
    </>
  )
}

async function ChromeFooter() {
  await connection()
  const settings = isDatabaseConfigured() ? await getSettings() : null
  const socials = [
    settings?.socialLinkedIn ? { label: "LinkedIn", href: settings.socialLinkedIn } : null,
    settings?.socialInstagram ? { label: "Instagram", href: settings.socialInstagram } : null,
    settings?.socialX ? { label: "X", href: settings.socialX } : null,
  ].filter((item): item is { label: string; href: string } => Boolean(item))
  const url = siteUrl()?.toString()
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    description: company.statement,
    ...(url ? { url } : {}),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteFooter socials={socials} />
    </>
  )
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<div className="h-[112px] bg-navy" />}>
        <ChromeHeader />
      </Suspense>
      <main id="content">
        <SitePageTransition>{children}</SitePageTransition>
      </main>
      <Suspense fallback={null}>
        <ChromeFooter />
      </Suspense>
    </>
  )
}
