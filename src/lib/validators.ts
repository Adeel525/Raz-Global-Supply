import { z } from "zod"

const email = z.string().trim().email("Enter a valid email address.").max(200)
const optionalText = z.string().trim().max(4000).optional().or(z.literal(""))

export const spamFields = {
  website: z.string().max(200).optional().or(z.literal("")),
  startedAt: z.coerce.number().int(),
}

export const quoteSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120),
  businessName: z.string().trim().min(2, "Enter the business name.").max(160),
  email,
  country: z.string().trim().min(2, "Enter a country or region.").max(80),
  enquiryType: z.enum(["wholesale", "import-export", "sourcing", "ecommerce", "partnership", "other"]),
  requirement: z.string().trim().min(10, "Describe the product or sourcing requirement.").max(4000),
  quantity: z.string().trim().min(1, "Enter an estimated quantity.").max(80),
  destination: z.string().trim().min(2, "Enter a delivery destination.").max(160),
  message: optionalText,
  ...spamFields,
})

export const supplierSchema = z.object({
  supplierName: z.string().trim().min(2, "Enter the supplier name.").max(160),
  company: z.string().trim().min(2, "Enter the company name.").max(160),
  country: z.string().trim().min(2, "Enter the country.").max(80),
  contactPerson: z.string().trim().min(2, "Enter a contact person.").max(120),
  email,
  productCategory: z.string().trim().min(2, "Enter the product categories.").max(160),
  description: z.string().trim().min(10, "Describe the products or supply offer.").max(4000),
  additional: optionalText,
  ...spamFields,
})

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120),
  email,
  company: z.string().trim().max(160).optional().or(z.literal("")),
  enquiryType: z.enum(["general", "wholesale", "sourcing", "import-export", "partnership", "ecommerce", "other"]),
  message: z.string().trim().min(10, "Enter a message.").max(4000),
  ...spamFields,
})

const addressSchema = z.object({
  line1: z.string().trim().min(3, "Enter an address.").max(160),
  line2: z.string().trim().max(160).optional().or(z.literal("")),
  city: z.string().trim().min(2, "Enter a city.").max(80),
  region: z.string().trim().max(80).optional().or(z.literal("")),
  postalCode: z.string().trim().min(2, "Enter a postal code.").max(20),
  country: z.string().trim().min(2, "Enter a country.").max(80),
})

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Enter the customer name.").max(120),
  email,
  company: z.string().trim().max(160).optional().or(z.literal("")),
  billing: addressSchema,
  shipping: addressSchema,
  sameAddress: z.boolean(),
})

export const productSchema = z.object({
  name: z.string().trim().min(2).max(160),
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a lowercase slug."),
  shortDescription: z.string().trim().min(10).max(280),
  description: z.string().trim().min(10).max(8000),
  sku: z.string().trim().max(64).optional().or(z.literal("")),
  categoryId: z.string().min(1, "Choose a category."),
  commercialMode: z.enum(["PUBLIC_PRICE", "QUOTE_ONLY", "QUANTITY_TIERS"]),
  priceMinor: z.string().trim().optional().or(z.literal("")),
  currency: z.string().trim().toUpperCase().optional().or(z.literal("")),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  trackInventory: z.boolean(),
  availableQuantity: z.string().trim().optional().or(z.literal("")),
  minimumOrderQuantity: z.coerce.number().int().min(1).max(9999),
  imageUrl: z.string().trim().max(500).optional().or(z.literal("")),
  imageAlt: z.string().trim().max(180).optional().or(z.literal("")),
  tiers: z.array(z.object({
    minQuantity: z.coerce.number().int().min(1).max(9999),
    priceMinor: z.coerce.number().int().min(0),
    currency: z.string().trim().toUpperCase().regex(/^[A-Z]{3}$/),
  })).max(8),
})

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().trim().max(500).optional().or(z.literal("")),
  imageUrl: z.string().trim().max(500).optional().or(z.literal("")),
  parentId: z.string().optional().or(z.literal("")),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  sortOrder: z.coerce.number().int().min(0).max(9999),
})

export function spamReason(input: { website?: string; startedAt: number }, now = Date.now()): "spam" | "too-fast" | "expired" | null {
  if (input.website && input.website.trim().length > 0) return "spam"
  if (!Number.isFinite(input.startedAt)) return "expired"
  const elapsed = now - input.startedAt
  if (elapsed < 3000) return "too-fast"
  if (elapsed > 1000 * 60 * 60 * 2) return "expired"
  return null
}

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const result: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form"
    if (!result[key]) result[key] = issue.message
  }
  return result
}

export type QuoteInput = z.infer<typeof quoteSchema>
export type SupplierInput = z.infer<typeof supplierSchema>
export type ContactInput = z.infer<typeof contactSchema>
export type CheckoutInput = z.infer<typeof checkoutSchema>
