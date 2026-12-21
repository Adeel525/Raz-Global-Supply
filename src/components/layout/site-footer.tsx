import Link from "next/link"
import { Logo } from "@/components/brand/logo"
import { company, footerCompanyLinks, footerInformationLinks } from "@/content/site"

export function SiteFooter() {
  return (
    <footer className="navy-grid bg-[#06111e] text-mist" style={{ viewTransitionName: "site-footer" }}>
      <div className="mx-auto grid max-w-[1440px] gap-12 px-[7vw] py-16 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-7 text-[#c5ced6]">{company.statement}</p>
        </div>
        <div>
          <h2 className="text-[11px] font-bold tracking-[0.18em] text-gold uppercase">Company</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {footerCompanyLinks.map((item) => (
              <li key={item.href}><Link className="footer-link hover:text-gold" href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[11px] font-bold tracking-[0.18em] text-gold uppercase">Information</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {footerInformationLinks.map((item) => (
              <li key={item.href}><Link className="footer-link hover:text-gold" href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[11px] font-bold tracking-[0.18em] text-gold uppercase">Contact</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {company.locationLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
            <li>
              <a className="footer-link hover:text-gold" href={`mailto:${company.email}`}>{company.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col gap-3 border-t border-white/10 px-[7vw] py-5 text-[11px] tracking-[0.08em] sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 RAZ Global Supply. All rights reserved.</p>
        <p>
          <Link className="footer-link hover:text-gold" href="/privacy-policy">Privacy Policy</Link>
          {" | "}
          <Link className="footer-link hover:text-gold" href="/terms">Terms of Use</Link>
        </p>
      </div>
    </footer>
  )
}
