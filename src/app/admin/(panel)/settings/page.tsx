import { saveSettings } from "@/actions/admin"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { getPrisma } from "@/lib/db"
import { getSettings, settingKeys } from "@/lib/settings"

const labels: Record<(typeof settingKeys)[number], string> = {
  companyDescription: "Company description",
  contactEmail: "Contact destination email",
  socialLinkedIn: "LinkedIn URL",
  socialInstagram: "Instagram URL",
  socialX: "X URL",
  storeCurrency: "Store currency (ISO 4217)",
  shippingFlatMinor: "Flat shipping amount in minor units",
  taxRateBps: "Tax rate in basis points (500 = 5%)",
  commerceEnabled: "Commerce enabled (true or false)",
}

export default async function SettingsPage() {
  if (!getPrisma()) return <p>The database is not configured.</p>
  const settings = await getSettings()
  return (
    <form className="grid max-w-2xl gap-4" action={async (formData) => {
      "use server"
      const input = Object.fromEntries(settingKeys.map((key) => [key, String(formData.get(key) ?? "")]))
      await saveSettings(input)
    }}>
      <h1 className="font-heading text-3xl font-bold">Website configuration</h1>
      <p className="text-sm leading-7 text-[#5c6874]">Leave contact details blank until the company provides them. Paid checkout also needs the Stripe environment variables.</p>
      {settingKeys.map((key) => (
        <label key={key} className="grid gap-1 text-sm">
          {labels[key]}
          {key === "companyDescription" ? <Textarea name={key} defaultValue={settings[key]} /> : <Input name={key} defaultValue={settings[key]} className="h-11 rounded-none" />}
        </label>
      ))}
      <Button type="submit" variant="gold">Save settings</Button>
    </form>
  )
}
