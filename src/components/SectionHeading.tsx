import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Pill, type Tone } from './Pill'
import { aos } from '@/lib/aos'

type Props = {
  eyebrow: string
  title: ReactNode
  /** Warna pill label. */
  tone?: Tone
  /** Elemen di kanan judul (link atau paragraf), turun ke bawah di HP. */
  aside?: ReactNode
  center?: boolean
  /** `lg` = 46 px (Beranda), `md` = 44 px (halaman dalam). */
  size?: 'md' | 'lg'
  className?: string
  as?: 'h2' | 'h1'
}

/** Label pill + judul section. Dipakai hampir di semua section. */
export function SectionHeading({ eyebrow, title, tone = 'yellow', aside, center, size = 'md', className, as: H = 'h2' }: Props) {
  const heading = (
    <div className={cn(center && 'mx-auto max-w-[720px] text-center')}>
      <Pill tone={tone}>{eyebrow}</Pill>
      <H className={cn('h2-section mt-4', size === 'lg' && 'md:text-[46px]')}>{title}</H>
    </div>
  )
  if (!aside)
    return (
      <div className={className} {...aos()}>
        {heading}
      </div>
    )
  return (
    <div className={cn('flex flex-wrap items-end justify-between gap-6', className)} {...aos()}>
      {heading}
      {aside}
    </div>
  )
}
