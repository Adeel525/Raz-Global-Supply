import Link from "next/link"
import { Logo } from "@/components/brand/logo"
import { capabilities, company, navigation } from "@/content/site"

export function SiteFooter({ socials }: { socials: { label: string; href: string }[] }) {
  return (
    <footer className="navy-grid bg-[#06111e] text-mist" style={{ viewTransitionName: "site-footer" }}>
      <div className="mx-auto grid max-w-[1440px] gap-12 px-[7vw] py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-7 text-[#c5ced6]">{company.statement}</p>
          <p className="mt-4 text-[11px] tracking-[0.16em] uppercase">{company.positioning}</p>
        </div>
        <div>
          <h2 className="text-[11px] font-bold tracking-[0.18em] text-gold uppercase">Navigate</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {navigation.map((item) => (
              <li key={item.href}><Link className="footer-link hover:text-gold" href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[11px] font-bold tracking-[0.18em] text-gold uppercase">Capabilities</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {capabilities.map((item) => (
              <li key={item.href}><Link className="footer-link hover:text-gold" href={item.href}>{item.title}</Link></li>
            ))}
            <li><Link className="footer-link hover:text-gold" href="/products">Product catalogue</Link></li>
            <li><Link className="footer-link hover:text-gold" href="/request-a-quote">Quote request</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-[11px] font-bold tracking-[0.18em] text-gold uppercase">Company</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            <li><Link className="footer-link hover:text-gold" href="/contact">Contact</Link></li>
            <li><Link className="footer-link hover:text-gold" href="/supplier-partnership">Supplier partnership</Link></li>
            <li><Link className="footer-link hover:text-gold" href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link className="footer-link hover:text-gold" href="/terms">Terms</Link></li>
            <li><Link className="footer-link hover:text-gold" href="/shipping-returns">Shipping and Returns</Link></li>
            {socials.map((item) => (
              <li key={item.href}><a className="footer-link hover:text-gold" href={item.href}>{item.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-[7vw] py-5 text-[11px] tracking-[0.08em]">
        © {new Date().getFullYear()} Raz Global Supply. {company.tagline}
      </div>
    </footer>
  )
}
