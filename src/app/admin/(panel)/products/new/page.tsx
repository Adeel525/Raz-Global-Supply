import { ProductEditor } from "@/components/admin/product-editor"
import { getPrisma } from "@/lib/db"

export default async function NewProductPage() {
  const prisma = getPrisma()
  if (!prisma) return <p>The product database is not configured.</p>
  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } })
  if (categories.length === 0) return <p>Create a category before adding a product.</p>
  return (
    <div>
      <h1 className="mb-6 font-heading text-3xl font-bold">New product</h1>
      <ProductEditor categories={categories} />
    </div>
  )
}
