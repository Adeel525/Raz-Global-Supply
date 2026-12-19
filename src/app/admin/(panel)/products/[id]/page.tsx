import { notFound } from "next/navigation"
import { ProductEditor } from "@/components/admin/product-editor"
import { getPrisma } from "@/lib/db"

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const prisma = getPrisma()
  if (!prisma) return <p>The product database is not configured.</p>
  const [product, categories] = await Promise.all([
    prisma.product.findUnique({ where: { id }, include: { images: true } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ])
  if (!product) notFound()
  return (
    <div>
      <h1 className="mb-6 font-heading text-3xl font-bold">Edit product</h1>
      <ProductEditor
        categories={categories}
        initial={{
          id: product.id,
          name: product.name,
          slug: product.slug,
          shortDescription: product.shortDescription,
          description: product.description,
          sku: product.sku ?? "",
          categoryId: product.categoryId,
          commercialMode: product.commercialMode,
          priceMinor: product.priceMinor?.toString() ?? "",
          currency: product.currency ?? "",
          status: product.status,
          trackInventory: product.trackInventory,
          availableQuantity: product.availableQuantity?.toString() ?? "",
          minimumOrderQuantity: product.minimumOrderQuantity,
          imageUrl: product.images[0]?.url ?? "",
          imageAlt: product.images[0]?.alt ?? "",
        }}
      />
    </div>
  )
}
