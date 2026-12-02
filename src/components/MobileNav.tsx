'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import type { NavItem } from '@/content/site'
import { cn } from '@/lib/cn'
import { isActive } from './NavLinks'

/**
 * Menu di bawah 1024 px: tombol hamburger membuka panel penuh di bawah baris menu.
 * Scroll body dikunci saat terbuka, tutup dengan Esc, klik link, atau saat route berubah.
 */
export function MobileNav({ items, cta }: { items: NavItem[]; cta: NavItem }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const buttonRef = useRef<HTMLButtonElement>(null)

  // Tutup saat route berubah (juga saat tombol back browser).
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <div className="flex items-center gap-2 lg:hidden">
      <Link
        href={cta.href}
        className="pop inline-flex min-h-11 items-center rounded-full bg-primary px-4 text-sm font-extrabold text-white no-underline hover:text-white"
      >
        {cta.label}
      </Link>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      <div
        id="mobile-menu"
        data-open={open}
        inert={!open}
        className="mobile-menu fixed inset-x-0 top-[var(--header-h)] bottom-0 z-40 overflow-y-auto border-t border-line bg-white px-5 pt-2 pb-10"
      >
        <nav aria-label="Menu utama" className="flex flex-col">
          {items.map((item) => {
            const active = isActive(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-14 items-center border-b border-line text-lg font-semibold text-ink no-underline hover:text-ink',
                  active && 'font-extrabold',
                )}
              >
                <span className={cn('rounded-full', active && 'bg-yellow px-3 py-1 -mx-3')}>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
