import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"
import { connection } from "next/server"

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
}
import { logoutAction } from "@/actions/auth"
import { requireAdmin } from "@/lib/admin"
import { Button } from "@/components/ui/button"

const links = [
  ["/admin", "Overview"],
  ["/admin/products", "Products"],
  ["/admin/categories", "Categories"],
  ["/admin/orders", "Orders"],
  ["/admin/enquiries/quotes", "Quotes"],
  ["/admin/enquiries/suppliers", "Suppliers"],
  ["/admin/enquiries/contact", "Contact"],
  ["/admin/settings", "Settings"],
]

async function Shell({ children }: { children: React.ReactNode }) {
  await connection()
  await requireAdmin()
  return (
    <div className="min-h-screen bg-paper md:grid md:grid-cols-[240px_1fr]">
      <aside className="bg-navy p-6 text-white">
        <p className="font-heading text-sm font-extrabold tracking-[0.16em]">RAZ ADMIN</p>
        <nav className="mt-8 grid gap-2 text-sm" aria-label="Admin">
          {links.map(([href, label]) => <Link key={href} className="hover:text-gold" href={href}>{label}</Link>)}
        </nav>
        <form action={logoutAction} className="mt-8">
          <Button type="submit" variant="light">Sign out</Button>
        </form>
      </aside>
      <div className="px-5 py-8 md:px-10">{children}</div>
    </div>
  )
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center bg-navy text-white">Checking access</div>}>
      <Shell>{children}</Shell>
    </Suspense>
  )
}
