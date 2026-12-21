"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, ShoppingBag } from "lucide-react"
import { Logo } from "@/components/brand/logo"
import { company, navigation } from "@/content/site"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

function active(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader({ commerceEnabled, cartCount }: { commerceEnabled: boolean; cartCount: number }) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuPath, setMenuPath] = useState<string | null>(null)
  const open = menuPath === pathname

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className="sticky top-0 z-40" style={{ viewTransitionName: "site-header" }}>
      <div className="flex min-h-[30px] flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-deep px-4 py-1.5 text-[9px] font-bold tracking-[0.14em] text-[#d4dbe2] uppercase sm:tracking-[0.22em]">
        {company.announcement.map((item, index) => (
          <span key={item} className="inline-flex items-center gap-3 whitespace-nowrap">
            {index > 0 ? <span className="text-gold" aria-hidden="true">|</span> : null}
            {item}
          </span>
        ))}
      </div>
      <header className={`border-b transition-[background-color,border-color,box-shadow] duration-500 ${scrolled ? "border-white/10 bg-navy/95 shadow-[0_12px_32px_rgba(5,14,25,0.32)] backdrop-blur" : "border-transparent bg-[#091827]"}`}>
        <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between gap-4 px-[7vw]">
          <Logo />
          <NavigationMenu className="hidden lg:flex" viewport={false}>
            <NavigationMenuList className="gap-1">
              {navigation.map((item) => (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuLink asChild>
                    <Link
                      href={item.href}
                      data-active={active(pathname, item.href) ? "true" : undefined}
                      className="nav-link rounded-none bg-transparent px-3 py-2 text-[12px] text-[#dce2e8] hover:bg-transparent hover:text-gold data-[active=true]:text-gold"
                    >
                      {item.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
          <div className="flex items-center gap-2">
            {commerceEnabled ? (
              <Button variant="ghost" size="icon" className="relative text-white hover:bg-white/10 hover:text-gold" asChild>
                <Link href="/cart" aria-label={`Shopping cart, ${cartCount} items`}>
                  <ShoppingBag />
                  <span className="sr-only">Cart</span>
                  {cartCount > 0 ? <span className="absolute top-1 right-1 grid min-w-4 place-items-center bg-gold px-1 text-[9px] font-bold text-ink">{cartCount}</span> : null}
                </Link>
              </Button>
            ) : null}
            <Button variant="gold" className="hidden sm:inline-flex" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Sheet open={open} onOpenChange={(next) => setMenuPath(next ? pathname : null)}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 lg:hidden" aria-label="Open navigation">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[min(100%,22rem)] border-white/10 bg-navy text-white">
                <SheetHeader>
                  <SheetTitle className="text-white">Menu</SheetTitle>
                </SheetHeader>
                <nav className="grid gap-1 px-4" aria-label="Mobile">
                  {navigation.map((item) => (
                    <SheetClose asChild key={item.href}>
                      <Link href={item.href} className="border-b border-white/10 py-3 text-sm text-[#dce2e8] hover:text-gold">
                        {item.label}
                      </Link>
                    </SheetClose>
                  ))}
                  {commerceEnabled ? (
                    <SheetClose asChild>
                      <Link href="/cart" className="border-b border-white/10 py-3 text-sm">Cart{cartCount > 0 ? ` (${cartCount})` : ""}</Link>
                    </SheetClose>
                  ) : null}
                  <Button variant="gold" className="mt-4" asChild>
                    <Link href="/contact">Contact Us</Link>
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </div>
  )
}
