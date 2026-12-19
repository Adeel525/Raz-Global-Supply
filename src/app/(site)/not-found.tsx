import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-[7vw] py-28">
      <p className="text-[11px] font-bold tracking-[0.18em] text-[#a77d36] uppercase">404</p>
      <h1 className="mt-3 font-heading text-4xl font-extrabold">This page is not on the site.</h1>
      <p className="mt-4 text-sm leading-7 text-[#5c6874]">The address may be mistyped, or the product is not published.</p>
      <Button variant="gold" className="mt-8" asChild><Link href="/">Back to home</Link></Button>
    </section>
  )
}
