import { redirect } from "next/navigation"
import { auth } from "@/auth"

export async function requireAdmin() {
  const session = await auth()
  const email = session?.user?.email?.toLowerCase()
  const expected = process.env.ADMIN_EMAIL?.toLowerCase()
  if (!email || !expected || email !== expected) redirect("/admin/login")
  return session
}

export function adminAuthConfigured(): boolean {
  return Boolean(process.env.AUTH_SECRET && process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD_HASH)
}
