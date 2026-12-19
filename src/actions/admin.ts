"use server"

import { mkdir, writeFile } from "fs/promises"
import path from "path"
import { revalidatePath } from "next/cache"
import type { EnquiryStatus, FulfilmentStatus, PaymentStatus } from "@prisma/client"
import { requireAdmin } from "@/lib/admin"
import { getPrisma } from "@/lib/db"
import { isIsoCurrency, parseMinorUnits } from "@/lib/money"
import { slugify } from "@/lib/slug"
import { categorySchema, productSchema } from "@/lib/validators"
import { settingKeys } from "@/lib/settings"

export type AdminState = { ok: boolean; message: string }

const recordablePayment: PaymentStatus[] = ["UNPAID", "PENDING", "FAILED", "REFUNDED", "NOT_REQUIRED"]

function database(): NonNullable<ReturnType<typeof getPrisma>> {
  const prisma = getPrisma()
  if (!prisma) throw new Error("DATABASE")
  return prisma
}

export async function saveProduct(input: unknown, id?: string): Promise<AdminState> {
  await requireAdmin()
  const parsed = productSchema.safeParse(input)
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the product fields." }
  const data = parsed.data
  const priceMinor = data.priceMinor ? parseMinorUnits(data.priceMinor) : null
  const currency = data.currency ? data.currency.toUpperCase() : ""
  if (data.commercialMode === "PUBLIC_PRICE" && (priceMinor == null || !isIsoCurrency(currency))) {
    return { ok: false, message: "A public-price product needs an integer minor-unit price and an ISO currency." }
  }
  if (data.commercialMode === "QUANTITY_TIERS" && data.tiers.length === 0 && priceMinor == null) {
    return { ok: false, message: "Add a base price or at least one quantity tier." }
  }
  if (currency && !isIsoCurrency(currency)) return { ok: false, message: "Currency must be a three-letter ISO code." }
  const quantity = data.availableQuantity ? parseMinorUnits(data.availableQuantity) : null
  if (data.trackInventory && quantity == null) return { ok: false, message: "Enter the available quantity as a whole number." }

  const prisma = database()
  const payload = {
    name: data.name,
    slug: data.slug || slugify(data.name),
    shortDescription: data.shortDescription,
    description: data.description,
    sku: data.sku || null,
    categoryId: data.categoryId,
    commercialMode: data.commercialMode,
    priceMinor,
    currency: currency || null,
    status: data.status,
    trackInventory: data.trackInventory,
    availableQuantity: data.trackInventory ? quantity : null,
    minimumOrderQuantity: data.minimumOrderQuantity,
  }
  try {
    const product = id
      ? await prisma.product.update({ where: { id }, data: payload })
      : await prisma.product.create({ data: payload })
    await prisma.priceTier.deleteMany({ where: { productId: product.id } })
    if (data.tiers.length > 0) {
      await prisma.priceTier.createMany({
        data: data.tiers.map((tier) => ({ ...tier, productId: product.id })),
      })
    }
    if (data.imageUrl) {
      await prisma.productImage.deleteMany({ where: { productId: product.id } })
      await prisma.productImage.create({
        data: { productId: product.id, url: data.imageUrl, alt: data.imageAlt || data.name, sortOrder: 0 },
      })
    }
  } catch {
    return { ok: false, message: "The product could not be saved. The slug or SKU may already exist." }
  }
  revalidatePath("/admin/products")
  revalidatePath("/products")
  return { ok: true, message: "Product saved." }
}

export async function deleteProduct(id: string): Promise<AdminState> {
  await requireAdmin()
  await database().product.delete({ where: { id } })
  revalidatePath("/admin/products")
  revalidatePath("/products")
  return { ok: true, message: "Product deleted." }
}

export async function saveCategory(input: unknown, id?: string): Promise<AdminState> {
  await requireAdmin()
  const parsed = categorySchema.safeParse(input)
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the category fields." }
  if (id && parsed.data.parentId === id) return { ok: false, message: "A category cannot be its own parent." }
  const prisma = database()
  const payload = {
    name: parsed.data.name,
    slug: parsed.data.slug,
    description: parsed.data.description || null,
    imageUrl: parsed.data.imageUrl || null,
    parentId: parsed.data.parentId || null,
    status: parsed.data.status,
    sortOrder: parsed.data.sortOrder,
  }
  try {
    if (id) await prisma.category.update({ where: { id }, data: payload })
    else await prisma.category.create({ data: payload })
  } catch {
    return { ok: false, message: "The category could not be saved. The slug may already exist, or products still depend on it." }
  }
  revalidatePath("/admin/categories")
  revalidatePath("/products")
  return { ok: true, message: "Category saved." }
}

export async function deleteCategory(id: string): Promise<AdminState> {
  await requireAdmin()
  try {
    await database().category.delete({ where: { id } })
  } catch {
    return { ok: false, message: "This category cannot be deleted while products are assigned to it." }
  }
  revalidatePath("/admin/categories")
  return { ok: true, message: "Category deleted." }
}

export async function updateEnquiryStatusForm(formData: FormData): Promise<void> {
  const kind = String(formData.get("kind"))
  const id = String(formData.get("id") ?? "")
  const status = String(formData.get("status"))
  if (kind !== "quote" && kind !== "supplier" && kind !== "contact") return
  if (status !== "NEW" && status !== "IN_REVIEW" && status !== "CLOSED") return
  await updateEnquiryStatus(kind, id, status)
}

export async function updateEnquiryStatus(kind: "quote" | "supplier" | "contact", id: string, status: EnquiryStatus): Promise<AdminState> {
  await requireAdmin()
  const prisma = database()
  if (kind === "quote") await prisma.quoteRequest.update({ where: { id }, data: { status } })
  if (kind === "supplier") await prisma.supplierInquiry.update({ where: { id }, data: { status } })
  if (kind === "contact") await prisma.contactInquiry.update({ where: { id }, data: { status } })
  revalidatePath("/admin")
  return { ok: true, message: "Status updated." }
}

export async function updateOrderStatus(id: string, fulfilmentStatus: FulfilmentStatus, paymentStatus: PaymentStatus): Promise<AdminState> {
  await requireAdmin()
  const prisma = database()
  const current = await prisma.order.findUnique({ where: { id } })
  if (!current) return { ok: false, message: "Order not found." }
  if (paymentStatus === "PAID") {
    if (current.paymentStatus !== "PAID") {
      return { ok: false, message: "Paid status can only be set by a verified payment confirmation." }
    }
    await prisma.order.update({ where: { id }, data: { fulfilmentStatus } })
    revalidatePath(`/admin/orders/${id}`)
    return { ok: true, message: "Fulfilment updated." }
  }
  if (!recordablePayment.includes(paymentStatus)) {
    return { ok: false, message: "That payment status cannot be set from the dashboard." }
  }
  if (current.paymentStatus === "PAID" && paymentStatus !== "REFUNDED") {
    return { ok: false, message: "A paid order can be recorded as refunded. It cannot be marked unpaid from the dashboard." }
  }
  await prisma.order.update({ where: { id }, data: { fulfilmentStatus, paymentStatus } })
  revalidatePath(`/admin/orders/${id}`)
  return { ok: true, message: "Order updated." }
}

export async function saveSettings(input: Record<string, string>): Promise<AdminState> {
  await requireAdmin()
  const prisma = database()
  for (const key of settingKeys) {
    const value = (input[key] ?? "").trim()
    await prisma.siteSetting.upsert({ where: { key }, update: { value }, create: { key, value } })
  }
  revalidatePath("/admin/settings")
  return { ok: true, message: "Settings saved." }
}

export async function uploadImage(formData: FormData): Promise<AdminState & { url?: string }> {
  await requireAdmin()
  const file = formData.get("file")
  if (!(file instanceof File) || file.size === 0) return { ok: false, message: "Choose an image." }
  if (file.size > 5_000_000) return { ok: false, message: "Images must be under 5 MB." }
  const types: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }
  const extension = types[file.type]
  if (!extension) return { ok: false, message: "Use a JPG, PNG, or WebP image." }
  const filename = `${crypto.randomUUID()}.${extension}`
  const directory = path.join(process.cwd(), "public", "uploads")
  await mkdir(directory, { recursive: true })
  await writeFile(path.join(directory, filename), Buffer.from(await file.arrayBuffer()))
  return { ok: true, message: "Image uploaded.", url: `/uploads/${filename}` }
}
