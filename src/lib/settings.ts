import { getPrisma, isDatabaseConfigured } from "@/lib/db"
import { isIsoCurrency } from "@/lib/money"

export const settingKeys = [
  "companyDescription",
  "contactEmail",
  "socialLinkedIn",
  "socialInstagram",
  "socialX",
  "storeCurrency",
  "shippingFlatMinor",
  "taxRateBps",
  "commerceEnabled",
] as const

export type SettingKey = (typeof settingKeys)[number]

export type SiteSettings = Record<SettingKey, string>

const emptySettings = Object.fromEntries(settingKeys.map((key) => [key, ""])) as SiteSettings

export async function getSettings(): Promise<SiteSettings> {
  const prisma = getPrisma()
  if (!prisma) return emptySettings
  try {
    const rows = await prisma.siteSetting.findMany()
    const settings = { ...emptySettings }
    for (const row of rows) {
      if (row.key in settings) settings[row.key as SettingKey] = row.value
    }
    return settings
  } catch {
    return emptySettings
  }
}

export function resolveStoreCurrency(settings: SiteSettings): string | null {
  const fromSetting = settings.storeCurrency.trim().toUpperCase()
  if (isIsoCurrency(fromSetting)) return fromSetting
  const fromEnv = process.env.STORE_CURRENCY?.trim().toUpperCase() ?? ""
  return isIsoCurrency(fromEnv) ? fromEnv : null
}

export function parseOptionalInt(value: string): number | null {
  if (!/^\d+$/.test(value.trim())) return null
  const parsed = Number(value.trim())
  return Number.isSafeInteger(parsed) ? parsed : null
}

export function commerceStatus(settings: SiteSettings) {
  const storeCurrency = resolveStoreCurrency(settings)
  const shippingFlatMinor = parseOptionalInt(settings.shippingFlatMinor)
  const taxRateBps = parseOptionalInt(settings.taxRateBps)
  const stripeConfigured = Boolean(process.env.STRIPE_SECRET_KEY && process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  return {
    databaseConfigured: isDatabaseConfigured(),
    commerceEnabled: isDatabaseConfigured() && settings.commerceEnabled !== "false",
    storeCurrency,
    shippingFlatMinor,
    taxRateBps,
    stripeConfigured,
    contactEmail: settings.contactEmail.trim() || process.env.CONTACT_TO_EMAIL?.trim() || null,
  }
}
