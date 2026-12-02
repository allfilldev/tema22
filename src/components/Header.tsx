import Link from 'next/link'
import { nav, navCta, site } from '@/content/site'
import { Logo } from './Logo'
import { MobileNav } from './MobileNav'
import { NavLinks } from './NavLinks'

/**
 * Topbar biru (jam, WA, email, IG) ikut tergulir, baris menu putih sticky.
 * Server Component: hanya NavLinks dan MobileNav yang berjalan di browser.
 */
export function Header() {
  const c = site.contact
  return (
    <>
      <div className="on-dark bg-primary text-[13px] font-semibold text-white">
        <div className="wrap flex flex-wrap justify-center gap-x-6 gap-y-1 py-2.5 sm:justify-between">
          <span className="hidden sm:inline">{c.hours}</span>
          <span className="flex flex-wrap gap-5">
            <a href={`https://wa.me/${c.whatsapp}`} className="text-white no-underline hover:text-white hover:underline">
              {c.whatsappDisplay}
            </a>
            <a href={`mailto:${c.email}`} className="text-white no-underline hover:text-white hover:underline">
              {c.email}
            </a>
            <a href={c.instagramUrl} className="hidden text-white no-underline hover:text-white hover:underline sm:inline">
              {c.instagram}
            </a>
          </span>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-5">
          <Link href="/" aria-label="Asah, ke beranda" className="flex text-logo hover:text-logo">
            <Logo />
          </Link>
          <NavLinks items={nav} />
          <Link
            href={navCta.href}
            className="pop hidden min-h-11 items-center rounded-full bg-primary px-[22px] text-[15px] font-extrabold text-white no-underline hover:text-white lg:inline-flex"
          >
            {navCta.label}
          </Link>
          <MobileNav items={nav} cta={navCta} />
        </div>
      </header>
    </>
  )
}
