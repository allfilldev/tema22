import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'yellow' | 'light' | 'outline-light' | 'outline'
type Shape = 'pill' | 'rounded'

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-primary hover:text-white',
  yellow: 'bg-yellow text-ink hover:text-ink [--pop-color:var(--color-yellow-shadow)]',
  light: 'bg-white text-ink hover:bg-white/90 hover:text-ink',
  'outline-light': 'border-[2.5px] border-white text-white hover:bg-white/10 hover:text-white',
  outline: 'border-[1.5px] border-line-strong text-ink hover:border-ink hover:text-ink',
}

/** Varian yang memakai bayangan timbul saat berbentuk pill. */
const popVariants: Variant[] = ['primary', 'yellow']

type Props = {
  href: string
  children: ReactNode
  variant?: Variant
  shape?: Shape
  className?: string
  /** Link luar (wa.me, maps) dibuka di tab baru. */
  external?: boolean
}

/** Tombol berupa link. Pill tebal dengan bayangan timbul, atau sudut 10 px untuk tombol di dalam kartu. */
export function Button({ href, children, variant = 'primary', shape = 'pill', className, external }: Props) {
  const cls = cn(
    'inline-flex min-h-11 items-center justify-center gap-2 no-underline transition-colors',
    shape === 'pill' ? 'rounded-full px-[26px] py-3.5 text-base font-extrabold' : 'rounded-btn px-[18px] py-3 text-[15px] font-semibold',
    shape === 'pill' && popVariants.includes(variant) && 'pop',
    shape === 'rounded' && variant === 'primary' && 'hover:bg-primary-hover',
    variants[variant],
    className,
  )
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  )
}
