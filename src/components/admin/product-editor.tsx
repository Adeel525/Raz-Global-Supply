"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { saveProduct, uploadImage } from "@/actions/admin"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

type CategoryOption = { id: string; name: string }
type Initial = {
  id?: string
  name: string
  slug: string
  shortDescription: string
  description: string
  sku: string
  categoryId: string
  commercialMode: "PUBLIC_PRICE" | "QUOTE_ONLY" | "QUANTITY_TIERS"
  priceMinor: string
  currency: string
  status: "DRAFT" | "PUBLISHED"
  trackInventory: boolean
  availableQuantity: string
  minimumOrderQuantity: number
  imageUrl: string
  imageAlt: string
}

const blank: Initial = {
  name: "", slug: "", shortDescription: "", description: "", sku: "", categoryId: "",
  commercialMode: "QUOTE_ONLY", priceMinor: "", currency: "", status: "DRAFT",
  trackInventory: false, availableQuantity: "", minimumOrderQuantity: 1, imageUrl: "", imageAlt: "",
}

export function ProductEditor({ categories, initial = blank }: { categories: CategoryOption[]; initial?: Initial }) {
  const router = useRouter()
  const [imageUrl, setImageUrl] = useState(initial.imageUrl)
  return (
    <form className="grid max-w-3xl gap-4" onSubmit={async (event) => {
      event.preventDefault()
      const form = new FormData(event.currentTarget)
      const tiers = [1, 2, 3].flatMap((index) => {
        const minQuantity = String(form.get(`tierMin${index}`) ?? "")
        const priceMinor = String(form.get(`tierPrice${index}`) ?? "")
        const currency = String(form.get(`tierCurrency${index}`) ?? "")
        if (!minQuantity || !priceMinor || !currency) return []
        return [{ minQuantity, priceMinor, currency }]
      })
      const result = await saveProduct({
        name: form.get("name"),
        slug: form.get("slug"),
        shortDescription: form.get("shortDescription"),
        description: form.get("description"),
        sku: form.get("sku"),
        categoryId: form.get("categoryId"),
        commercialMode: form.get("commercialMode"),
        priceMinor: form.get("priceMinor"),
        currency: form.get("currency"),
        status: form.get("status"),
        trackInventory: form.get("trackInventory") === "on",
        availableQuantity: form.get("availableQuantity"),
        minimumOrderQuantity: form.get("minimumOrderQuantity"),
        imageUrl,
        imageAlt: form.get("imageAlt"),
        tiers,
      }, initial.id)
      if (result.ok) {
        toast.success(result.message)
        router.push("/admin/products")
        router.refresh()
      } else toast.error(result.message)
    }}>
      <label className="grid gap-1 text-sm">Name<Input name="name" required defaultValue={initial.name} className="h-11 rounded-none" /></label>
      <label className="grid gap-1 text-sm">Slug<Input name="slug" required defaultValue={initial.slug} className="h-11 rounded-none" /></label>
      <label className="grid gap-1 text-sm">Short description<Textarea name="shortDescription" required defaultValue={initial.shortDescription} /></label>
      <label className="grid gap-1 text-sm">Description<Textarea name="description" required defaultValue={initial.description} className="min-h-32" /></label>
      <label className="grid gap-1 text-sm">SKU<Input name="sku" defaultValue={initial.sku} className="h-11 rounded-none" /></label>
      <label className="grid gap-1 text-sm">Category
        <select name="categoryId" defaultValue={initial.categoryId} required className="h-11 border bg-white px-3">
          <option value="">Choose</option>
          {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
        </select>
      </label>
      <label className="grid gap-1 text-sm">Commercial mode
        <select name="commercialMode" defaultValue={initial.commercialMode} className="h-11 border bg-white px-3">
          <option value="PUBLIC_PRICE">Public price</option>
          <option value="QUOTE_ONLY">Quote only</option>
          <option value="QUANTITY_TIERS">Quantity tiers</option>
        </select>
      </label>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-1 text-sm">Price in minor units<Input name="priceMinor" defaultValue={initial.priceMinor} className="h-11 rounded-none" /></label>
        <label className="grid gap-1 text-sm">Currency<Input name="currency" defaultValue={initial.currency} maxLength={3} className="h-11 rounded-none" /></label>
      </div>
      <p className="text-xs text-[#5c6874]">Optional quantity tiers. Leave a row blank to skip it.</p>
      {[1, 2, 3].map((index) => (
        <div key={index} className="grid gap-2 md:grid-cols-3">
          <Input name={`tierMin${index}`} placeholder="Min quantity" className="h-11 rounded-none" />
          <Input name={`tierPrice${index}`} placeholder="Price minor units" className="h-11 rounded-none" />
          <Input name={`tierCurrency${index}`} placeholder="USD" className="h-11 rounded-none" />
        </div>
      ))}
      <label className="grid gap-1 text-sm">Status
        <select name="status" defaultValue={initial.status} className="h-11 border bg-white px-3">
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
        </select>
      </label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="trackInventory" defaultChecked={initial.trackInventory} /> Track inventory</label>
      <label className="grid gap-1 text-sm">Available quantity<Input name="availableQuantity" defaultValue={initial.availableQuantity} className="h-11 rounded-none" /></label>
      <label className="grid gap-1 text-sm">Minimum order quantity<Input name="minimumOrderQuantity" type="number" min={1} defaultValue={initial.minimumOrderQuantity} className="h-11 rounded-none" /></label>
      <label className="grid gap-1 text-sm">Image URL<Input name="imageUrl" value={imageUrl} onChange={(event) => setImageUrl(event.target.value)} className="h-11 rounded-none" /></label>
      <label className="grid gap-1 text-sm">Image alt text<Input name="imageAlt" defaultValue={initial.imageAlt} className="h-11 rounded-none" /></label>
      <label className="grid gap-1 text-sm">Upload image
        <input type="file" accept="image/png,image/jpeg,image/webp" onChange={async (event) => {
          const file = event.target.files?.[0]
          if (!file) return
          const body = new FormData()
          body.set("file", file)
          const result = await uploadImage(body)
          if (result.ok && result.url) {
            setImageUrl(result.url)
            toast.success(result.message)
          } else toast.error(result.message)
        }} />
      </label>
      <Button type="submit" variant="gold">Save product</Button>
    </form>
  )
}
