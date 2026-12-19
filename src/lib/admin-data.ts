import { getPrisma } from "@/lib/db"

export async function getDashboard() {
  const prisma = getPrisma()
  if (!prisma) return { configured: false as const }
  try {
    const [products, published, quotes, suppliers, contacts, orders, paymentGroups] = await Promise.all([
      prisma.product.count(),
      prisma.product.count({ where: { status: "PUBLISHED" } }),
      prisma.quoteRequest.count({ where: { status: { not: "CLOSED" } } }),
      prisma.supplierInquiry.count({ where: { status: { not: "CLOSED" } } }),
      prisma.contactInquiry.count({ where: { status: { not: "CLOSED" } } }),
      prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 6, include: { customer: true } }),
      prisma.order.groupBy({ by: ["paymentStatus"], _count: true }),
    ])
    return { configured: true as const, products, published, quotes, suppliers, contacts, orders, paymentGroups }
  } catch {
    return { configured: true as const, error: true as const }
  }
}
