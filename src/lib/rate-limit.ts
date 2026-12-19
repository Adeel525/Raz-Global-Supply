import { createHash } from "crypto"
import { headers } from "next/headers"
import { getPrisma } from "@/lib/db"

export async function clientIp(): Promise<string> {
  const headerList = await headers()
  return headerList.get("x-forwarded-for")?.split(",")[0]?.trim() || headerList.get("x-real-ip") || "local"
}

function rateKey(scope: string, ip: string): string {
  return createHash("sha256")
    .update(`${process.env.AUTH_SECRET ?? "unconfigured"}:${scope}:${ip}`)
    .digest("hex")
}

export async function allowSubmission(scope: string, ip: string): Promise<boolean> {
  const prisma = getPrisma()
  if (!prisma) return false
  const key = rateKey(scope, ip)
  const since = new Date(Date.now() - 60 * 60 * 1000)
  const count = await prisma.rateLimitEvent.count({
    where: { key, createdAt: { gte: since } },
  })
  if (count >= 8) return false
  await prisma.rateLimitEvent.create({ data: { key } })
  await prisma.rateLimitEvent.deleteMany({
    where: { createdAt: { lt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) } },
  }).catch(() => undefined)
  return true
}
