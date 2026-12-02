import type { Faq as FaqItem } from '@/content/types'
import { cn } from '@/lib/cn'
import { IconPlus } from './icons'

type Props = {
  items: FaqItem[]
  /** `cards` untuk kartu terpisah, `lines` untuk daftar bergaris (halaman Program). */
  variant?: 'cards' | 'lines'
  className?: string
}

/** Accordion `<details>` native tanpa JavaScript. Item pertama terbuka. */
export function Faq({ items, variant = 'cards', className }: Props) {
  if (variant === 'lines') {
    return (
      <div className={cn('border-t border-line', className)}>
        {items.map((item, i) => (
          <details key={item.q} open={i === 0} className="border-b border-line py-[22px]">
            <summary className="flex min-h-11 items-center justify-between gap-4 text-[17px] font-semibold md:text-lg">
              {item.q}
              <IconPlus size={22} strokeWidth={2.2} className="faq-plus flex-none text-primary transition-transform" />
            </summary>
            <p className="mt-3 mb-0 text-base leading-[1.6] text-body">{item.a}</p>
          </details>
        ))}
      </div>
    )
  }
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {items.map((item, i) => (
        <details key={item.q} open={i === 0} className="rounded-[18px] border border-line bg-white px-6 py-5">
          <summary className="flex items-center justify-between gap-4 text-[17px] font-bold">
            {item.q}
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-tint text-primary">
              <IconPlus size={18} className="faq-plus transition-transform" />
            </span>
          </summary>
          <p className="mt-3 mb-0 text-[15px] leading-[1.65] text-body">{item.a}</p>
        </details>
      ))}
    </div>
  )
}
