import Link from "next/link"
import { deleteProduct } from "@/actions/admin"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getPrisma } from "@/lib/db"

export default async function ProductsAdmin() {
  const prisma = getPrisma()
  if (!prisma) return <p>The product database is not configured.</p>
  const products = await prisma.product.findMany({ include: { category: true }, orderBy: { updatedAt: "desc" } })
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-heading text-3xl font-bold">Products</h1>
        <Button variant="gold" asChild><Link href="/admin/products/new">New product</Link></Button>
      </div>
      {products.length === 0 ? <p className="mt-6 text-sm">No products have been created.</p> : (
        <Table className="mt-6 text-sm">
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Mode</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell><Link className="underline" href={`/admin/products/${product.id}`}>{product.name}</Link></TableCell>
                <TableCell>{product.status}</TableCell>
                <TableCell>{product.commercialMode}</TableCell>
                <TableCell>{product.category.name}</TableCell>
                <TableCell>
                  <form action={async () => { "use server"; await deleteProduct(product.id) }}>
                    <button className="text-xs font-bold uppercase" type="submit">Delete</button>
                  </form>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  )
}
