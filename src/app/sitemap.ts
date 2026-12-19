import type { MetadataRoute } from "next"
import { getPrisma } from "@/lib/db"
import { siteUrl } from "@/lib/metadata"

const paths = ["", "/about", "/capabilities", "/products", "/global-trade", "/supplier-partnership", "/request-a-quote", "/contact", "/privacy-policy", "/terms", "/shipping-returns"]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl()?.origin ?? ""
  const entries = paths.map((path) => ({
    url: `${base}${path || "/"}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.6,
  }))
  const prisma = getPrisma()
  if (!prisma) return entries
  try {
    const products = await prisma.product.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } })
    return [
      ...entries,
      ...products.map((product) => ({
        url: `${base}/products/${product.slug}`,
        lastModified: product.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.5,
      })),
    ]
  } catch {
    return entries
  }
}
