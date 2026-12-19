import { saveCategory, deleteCategory } from "@/actions/admin"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { getPrisma } from "@/lib/db"

export default async function CategoriesPage() {
  const prisma = getPrisma()
  if (!prisma) return <p>The database is not configured.</p>
  const categories = await prisma.category.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] })
  return (
    <div className="grid gap-10">
      <div>
        <h1 className="font-heading text-3xl font-bold">Categories</h1>
        {categories.length === 0 ? <p className="mt-4 text-sm">No categories yet.</p> : (
          <ul className="mt-4 grid gap-2 text-sm">
            {categories.map((category) => (
              <li key={category.id} className="flex items-center justify-between border border-[#d7d4cc] bg-white px-4 py-3">
                <span>{category.name} · {category.status} · /{category.slug}</span>
                <form action={async () => { "use server"; await deleteCategory(category.id) }}><button type="submit">Delete</button></form>
              </li>
            ))}
          </ul>
        )}
      </div>
      <form className="grid max-w-xl gap-3" action={async (formData) => {
        "use server"
        await saveCategory({
          name: formData.get("name"),
          slug: formData.get("slug"),
          description: formData.get("description"),
          imageUrl: formData.get("imageUrl"),
          parentId: formData.get("parentId"),
          status: formData.get("status"),
          sortOrder: formData.get("sortOrder"),
        })
      }}>
        <h2 className="font-heading text-xl font-bold">Add a category</h2>
        <Input name="name" required placeholder="Name" className="h-11 rounded-none" />
        <Input name="slug" required placeholder="slug" className="h-11 rounded-none" />
        <Input name="description" placeholder="Description" className="h-11 rounded-none" />
        <Input name="imageUrl" placeholder="Image URL" className="h-11 rounded-none" />
        <select name="parentId" className="h-11 border bg-white px-3" defaultValue="">
          <option value="">No parent</option>
          {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
        </select>
        <select name="status" className="h-11 border bg-white px-3" defaultValue="DRAFT">
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
        </select>
        <Input name="sortOrder" type="number" defaultValue={0} className="h-11 rounded-none" />
        <Button type="submit" variant="gold">Save category</Button>
      </form>
    </div>
  )
}
