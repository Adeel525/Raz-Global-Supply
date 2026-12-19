import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

const defaults: Record<string, string> = {
  companyDescription: "",
  contactEmail: "",
  socialLinkedIn: "",
  socialInstagram: "",
  socialX: "",
  storeCurrency: "",
  shippingFlatMinor: "",
  taxRateBps: "",
  commerceEnabled: "true",
}

async function main() {
  for (const [key, value] of Object.entries(defaults)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: {},
      create: { key, value },
    })
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (error: unknown) => {
    console.error(error)
    await prisma.$disconnect()
    process.exit(1)
  })
