'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { NavItem } from '@/content/site'
import { cn } from '@/lib/cn'

export function isActive(pathname: string, href: string): boolean {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

/** Menu desktop. Link aktif berupa pill kuning. */
export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname()
  return (
    <nav aria-label="Menu utama" className="hidden items-center gap-0.5 text-[15px] font-semibold lg:flex">
      {items.map((item) => {
        const active = isActive(pathname, item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'rounded-full px-4 py-[9px] text-ink no-underline transition-colors hover:text-ink',
              active ? 'bg-yellow font-extrabold' : 'hover:bg-surface',
            )}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
