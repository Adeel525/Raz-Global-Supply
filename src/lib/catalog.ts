import type { Prisma, ProductCommercialMode, PublicationStatus } from "@prisma/client"
import { connection } from "next/server"
import type { CatalogProduct } from "@/lib/commerce"
import { getPrisma } from "@/lib/db"

const productInclude = {
  images: { orderBy: { sortOrder: "asc" as const } },
  priceTiers: { orderBy: { minQuantity: "asc" as const } },
  category: true,
} satisfies Prisma.ProductInclude

type ProductRecord = Prisma.ProductGetPayload<{ include: typeof productInclude }>

export function toCatalogProduct(product: ProductRecord): CatalogProduct {
  const image = product.images[0]
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    sku: product.sku,
    status: product.status,
    commercialMode: product.commercialMode,
    priceMinor: product.priceMinor,
    currency: product.currency,
    trackInventory: product.trackInventory,
    availableQuantity: product.availableQuantity,
    minimumOrderQuantity: product.minimumOrderQuantity,
    imageUrl: image?.url ?? null,
    imageAlt: image?.alt ?? null,
    tiers: product.priceTiers.map((tier) => ({
      minQuantity: tier.minQuantity,
      priceMinor: tier.priceMinor,
      currency: tier.currency,
    })),
  }
}

export type CatalogueQuery = {
  q?: string
  category?: string
  sort?: string
  page?: number
}

export async function getPublishedCatalogue(query: CatalogueQuery) {
  await connection()
  const prisma = getPrisma()
  if (!prisma) return { database: false as const, items: [], total: 0, categories: [] }

  const pageSize = 12
  const page = query.page && query.page > 0 ? query.page : 1
  const where: Prisma.ProductWhereInput = {
    status: "PUBLISHED",
    ...(query.q
      ? {
          OR: [
            { name: { contains: query.q, mode: "insensitive" } },
            { shortDescription: { contains: query.q, mode: "insensitive" } },
            { sku: { contains: query.q, mode: "insensitive" } },
          ],
        }
      : {}),
    ...(query.category ? { category: { slug: query.category, status: "PUBLISHED" } } : {}),
  }
  const orderBy: Prisma.ProductOrderByWithRelationInput =
    query.sort === "name" ? { name: "asc" } : { createdAt: "desc" }

  try {
    const [total, records, categories] = await Promise.all([
      prisma.product.count({ where }),
      prisma.product.findMany({
        where,
        include: productInclude,
        orderBy,
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.category.findMany({
        where: { status: "PUBLISHED" },
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      }),
    ])
    return {
      database: true as const,
      items: records.map(toCatalogProduct),
      total,
      page,
      pageSize,
      categories,
    }
  } catch {
    return { database: true as const, error: true as const, items: [], total: 0, page, pageSize, categories: [] }
  }
}

export async function getPublishedProduct(slug: string) {
  await connection()
  const prisma = getPrisma()
  if (!prisma) return { database: false as const, product: null }
  try {
    const product = await prisma.product.findFirst({
      where: { slug, status: "PUBLISHED" },
      include: productInclude,
    })
    if (!product) return { database: true as const, product: null }
    const related = await prisma.product.findMany({
      where: {
        status: "PUBLISHED",
        categoryId: product.categoryId,
        id: { not: product.id },
      },
      include: productInclude,
      take: 4,
    })
    return {
      database: true as const,
      product,
      catalog: toCatalogProduct(product),
      related: related.map(toCatalogProduct),
    }
  } catch {
    return { database: true as const, error: true as const, product: null }
  }
}

export async function getProductsForCart(ids: string[]) {
  const prisma = getPrisma()
  if (!prisma || ids.length === 0) return []
  const records = await prisma.product.findMany({
    where: { id: { in: ids } },
    include: productInclude,
  })
  return records.map(toCatalogProduct)
}

export async function getPublishedCategories() {
  await connection()
  const prisma = getPrisma()
  if (!prisma) return []
  try {
    return await prisma.category.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    })
  } catch {
    return []
  }
}

export type { ProductCommercialMode, PublicationStatus }
