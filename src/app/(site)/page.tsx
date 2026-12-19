import { Suspense } from "react"
import { HomePage } from "@/components/home/home-page"
import { getPublishedCategories } from "@/lib/catalog"
import { pageMetadata } from "@/lib/metadata"

export const metadata = {
  ...pageMetadata(
    "Raz Global Supply",
    "Connecting products, suppliers and opportunities through wholesale distribution, sourcing and international trade.",
    "/",
  ),
  title: { absolute: "Raz Global Supply | Connecting Markets. Delivering Possibilities." },
}

async function Categories() {
  const categories = await getPublishedCategories()
  return <HomePage categories={categories} />
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-[70vh] bg-navy" />}>
      <Categories />
    </Suspense>
  )
}
