import Link from "next/link"
import { cn } from "cn"

export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const word = tone === "light" ? "text-white" : "text-navy"
  const sub = tone === "light" ? "text-[#b7c0ca]" : "text-[#5c6874]"
  return (
    <Link href="/" aria-label="Raz Global Supply home" className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
        <path d="M6 30V6h8.6c4.5 0 7.3 2.3 7.3 5.8 0 2.5-1.4 4.3-3.7 5.1L24.8 30h-4.8l-5.6-11.4H11v11.4H6Zm5-14.2h3.4c1.9 0 3.1-.9 3.1-2.4s-1.2-2.3-3.1-2.3H11v4.7Z" fill={tone === "light" ? "#fff" : "#071525"} />
        <circle cx="28" cy="27.5" r="2.1" fill="#D7B36A" />
      </svg>
      <span className="leading-none">
        <span className={cn("block font-heading text-[13px] font-extrabold tracking-[0.18em]", word)}>RAZ</span>
        <span className={cn("mt-1 block text-[8px] font-semibold tracking-[0.28em]", sub)}>GLOBAL SUPPLY</span>
      </span>
    </Link>
  )
}
