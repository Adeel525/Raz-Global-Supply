import type { Metadata } from "next"

const siteName = "Raz Global Supply"
const defaultDescription = "Wholesale distribution, strategic sourcing and international trade solutions."

export function siteUrl(): URL | null {
  const value = process.env.NEXT_PUBLIC_SITE_URL
  if (!value) return null
  try {
    return new URL(value)
  } catch {
    return null
  }
}

export function pageMetadata(title: string, description: string, path = "/"): Metadata {
  const url = siteUrl()
  return {
    title,
    description,
    alternates: url ? { canonical: new URL(path, url).toString() } : undefined,
    openGraph: {
      title,
      description,
      siteName,
      type: "website",
      url: url ? new URL(path, url).toString() : undefined,
      images: [{ url: "/opengraph-image", alt: "Raz Global Supply" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  }
}

export const rootMetadata: Metadata = {
  metadataBase: siteUrl() ?? undefined,
  title: {
    default: `${siteName} | Connecting Markets. Delivering Possibilities.`,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  applicationName: siteName,
  robots: { index: true, follow: true },
}
