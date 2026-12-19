import { Suspense, ViewTransition } from "react"
import Image from "next/image"
import Link from "next/link"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { PageHeader } from "@/components/layout/page-header"
import { Reveal } from "@/components/motion/reveal"
import { getPublishedCatalogue } from "@/lib/catalog"
import { formatMoney } from "@/lib/money"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "Products",
  "Published products from Raz Global Supply. The catalogue shows only items an administrator has made public.",
  "/products",
)

async function Catalogue({ searchParams }: { searchParams: Promise<{ q?: string; category?: string; sort?: string; page?: string }> }) {
  const params = await searchParams
  const page = Number(params.page ?? "1")
  const result = await getPublishedCatalogue({
    q: params.q,
    category: params.category,
    sort: params.sort,
    page: Number.isFinite(page) ? page : 1,
  })
  const query = new URLSearchParams()
  if (params.q) query.set("q", params.q)
  if (params.category) query.set("category", params.category)
  if (params.sort) query.set("sort", params.sort)

  return (
    <Reveal className="mx-auto max-w-[1440px] px-[7vw] py-12">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink asChild><Link href="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>Products</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <form className="mt-8 grid gap-3 md:grid-cols-[1fr_180px_160px_auto]" action="/products">
        <input name="q" defaultValue={params.q} placeholder="Search published products" aria-label="Search products" className="h-11 border border-[#d7d4cc] bg-white px-3 text-sm transition-[border-color,box-shadow] duration-300 focus-visible:border-gold" />
        <select name="category" defaultValue={params.category ?? ""} aria-label="Category" className="h-11 border border-[#d7d4cc] bg-white px-3 text-sm transition-[border-color,box-shadow] duration-300 focus-visible:border-gold">
          <option value="">All categories</option>
          {result.categories.map((category) => <option key={category.id} value={category.slug}>{category.name}</option>)}
        </select>
        <select name="sort" defaultValue={params.sort ?? "newest"} aria-label="Sort" className="h-11 border border-[#d7d4cc] bg-white px-3 text-sm transition-[border-color,box-shadow] duration-300 focus-visible:border-gold">
          <option value="newest">Newest</option>
          <option value="name">Name</option>
        </select>
        <button className="h-11 bg-navy px-5 text-[11px] font-bold tracking-[0.12em] text-white uppercase transition-colors duration-300 hover:bg-navy-2" type="submit">Apply</button>
      </form>
      {"error" in result ? (
        <p className="mt-10 border border-destructive/40 bg-white p-6 text-sm" role="alert">The catalogue could not be loaded. Check the database connection and try again.</p>
      ) : !result.database ? (
        <p className="mt-10 border border-dashed border-[#c8c2b4] bg-white p-8 text-sm leading-7">Our product portfolio is evolving. Connect with our team to discuss your specific sourcing and supply requirements. The catalogue database is not connected in this environment.</p>
      ) : result.items.length === 0 ? (
        <p className="mt-10 border border-dashed border-[#c8c2b4] bg-white p-8 text-sm leading-7">Our product portfolio is evolving. Connect with our team to discuss your specific sourcing and supply requirements.</p>
      ) : (
        <>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {result.items.map((product) => (
              <li key={product.id}>
                <Link href={`/products/${product.slug}`} className="lift-card block h-full border border-[#d7d4cc] bg-white p-5 hover:border-gold">
                  <ViewTransition name={`product-${product.slug}`}>
                    {product.imageUrl ? <Image src={product.imageUrl} alt={product.imageAlt ?? ""} width={640} height={320} unoptimized className="mb-4 h-40 w-full object-cover" /> : <div className="mb-4 grid h-40 place-items-center bg-navy font-heading text-3xl text-gold">R</div>}
                  </ViewTransition>
                  <h2 className="font-heading text-xl font-bold">{product.name}</h2>
                  <p className="mt-2 text-sm leading-6 text-[#5c6874]">{product.commercialMode === "QUOTE_ONLY" || product.priceMinor == null || !product.currency ? "Quote only" : formatMoney(product.priceMinor, product.currency)}</p>
                </Link>
              </li>
            ))}
          </ul>
          <nav className="mt-8 flex gap-4 text-sm" aria-label="Pagination">
            {result.page > 1 ? <Link href={`/products?${new URLSearchParams({ ...Object.fromEntries(query), page: String(result.page - 1) })}`}>Previous</Link> : null}
            {result.page * result.pageSize < result.total ? <Link href={`/products?${new URLSearchParams({ ...Object.fromEntries(query), page: String(result.page + 1) })}`}>Next</Link> : null}
          </nav>
        </>
      )}
    </Reveal>
  )
}

export default function ProductsPage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string; sort?: string; page?: string }> }) {
  return (
    <>
      <PageHeader kicker="Products" title="A catalogue that grows with the business." lede="Published products appear here. Nothing is invented to fill an empty shelf." />
      <Suspense fallback={<div className="px-[7vw] py-16"><div className="h-40 animate-pulse bg-[#e7e4dc]" /></div>}>
        <Catalogue searchParams={searchParams} />
      </Suspense>
    </>
  )
}
