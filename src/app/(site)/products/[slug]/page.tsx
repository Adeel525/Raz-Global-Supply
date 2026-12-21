import { Suspense, ViewTransition } from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PurchasePanel } from "@/components/commerce/purchase-panel"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { getPublishedProduct } from "@/lib/catalog"
import { isDatabaseConfigured } from "@/lib/db"
import { formatMoney } from "@/lib/money"
import { pageMetadata, siteUrl } from "@/lib/metadata"

async function ProductView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const result = await getPublishedProduct(slug)
  if (!result.database || ("error" in result && result.error)) {
    return <p className="px-[7vw] py-16 text-sm">This product is not available to view right now. Please contact our team for product information.</p>
  }
  if (!result.product || !result.catalog) notFound()
  const product = result.product
  const priced = product.priceMinor != null && product.currency && product.commercialMode !== "QUOTE_ONLY"
  const url = siteUrl()
  const jsonLd = priced && url ? {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    sku: product.sku ?? undefined,
    image: product.images[0]?.url,
    offers: {
      "@type": "Offer",
      priceCurrency: product.currency,
      price: (product.priceMinor ?? 0) / 100,
      availability: product.trackInventory && (product.availableQuantity ?? 0) < 1 ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      url: new URL(`/products/${product.slug}`, url).toString(),
    },
  } : null

  return (
    <article className="mx-auto max-w-[1440px] px-[7vw] py-12">
      {jsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /> : null}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink asChild><Link href="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink asChild><Link href="/products">Products</Link></BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>{product.name}</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          {product.images.length > 0 ? product.images.map((image, index) => (
            index === 0 ? (
              <ViewTransition key={image.id} name={`product-${product.slug}`}>
                <Image src={image.url} alt={image.alt} width={1200} height={900} unoptimized className="mb-3 h-auto w-full object-cover" />
              </ViewTransition>
            ) : (
              <Image key={image.id} src={image.url} alt={image.alt} width={1200} height={900} unoptimized className="mb-3 h-auto w-full object-cover" />
            )
          )) : (
            <ViewTransition name={`product-${product.slug}`}>
              <div className="grid h-80 place-items-center bg-navy font-heading text-6xl text-gold">R</div>
            </ViewTransition>
          )}
        </div>
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] text-[#a77d36] uppercase">{product.category.name}</p>
          <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-[-0.03em]">{product.name}</h1>
          {product.sku ? <p className="mt-2 text-sm text-[#5c6874]">SKU {product.sku}</p> : null}
          <p className="mt-4 text-sm leading-7">{product.shortDescription}</p>
          <PurchasePanel product={result.catalog} commerceEnabled={isDatabaseConfigured()} />
          <div className="mt-8 max-w-none text-sm leading-8 text-[#5c6874] whitespace-pre-wrap">{product.description}</div>
        </div>
      </div>
      {result.related.length > 0 ? (
        <section className="mt-16">
          <h2 className="font-heading text-2xl font-bold">Related products</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {result.related.map((item) => (
              <li key={item.id}><Link className="lift-card block border border-[#d7d4cc] bg-white p-4" href={`/products/${item.slug}`}>{item.name}<span className="mt-2 block text-sm text-[#5c6874]">{item.priceMinor != null && item.currency ? formatMoney(item.priceMinor, item.currency) : "Contact for details"}</span></Link></li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return pageMetadata("Product", "A published Raz Global Supply product.", `/products/${slug}`)
}

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="px-[7vw] py-16"><div className="h-80 animate-pulse bg-[#e7e4dc]" /></div>}>
      <ProductView params={params} />
    </Suspense>
  )
}
