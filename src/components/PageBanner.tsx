import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Img } from '@/content/types'
import { cn } from '@/lib/cn'
import { Blob, Star } from './Decor'

export type BannerTone = 'blue' | 'purple' | 'orange' | 'green'

/** Latar, cincin dekoratif, dan warna teks sekunder per warna banner. */
const tones: Record<BannerTone, { bg: string; ring: string; soft: string }> = {
  blue: { bg: 'bg-primary', ring: 'border-primary-ring', soft: 'text-on-primary' },
  purple: { bg: 'bg-purple', ring: 'border-purple-ring', soft: 'text-on-purple' },
  orange: { bg: 'bg-orange', ring: 'border-orange-ring', soft: 'text-white' },
  green: { bg: 'bg-green', ring: 'border-green-ring', soft: 'text-white' },
}

type Props = {
  title: string
  description: string
  /** Label breadcrumb terakhir (halaman ini). */
  crumb: string
  /** Breadcrumb tengah opsional, misal Program di halaman detail. */
  parent?: { label: string; href: string }
  image: Img
  tone: BannerTone
  /** Warna bintang di pojok foto, misal `text-green`. */
  starClass?: string
  children?: ReactNode
}

/** Banner halaman dalam: latar warna, judul di kiri, foto miring berbingkai putih di kanan. */
export function PageBanner({ title, description, crumb, parent, image, tone, starClass = 'text-white', children }: Props) {
  const t = tones[tone]
  const crumbLink = cn(t.soft, 'no-underline hover:text-white hover:underline')
  return (
    <section className={cn('on-dark relative overflow-hidden text-white', t.bg)}>
      <Blob className={cn('-top-[150px] -right-[130px] h-[380px] w-[380px] border-[52px]', t.ring)} />
      <div className="wrap relative grid items-center gap-10 pt-12 pb-16 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:pt-16 lg:pb-[76px]">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className={cn('text-sm font-semibold', t.soft)}>
            <Link href="/" className={crumbLink}>
              Beranda
            </Link>
            {parent && (
              <>
                {' / '}
                <Link href={parent.href} className={crumbLink}>
                  {parent.label}
                </Link>
              </>
            )}
            {' / '}
            <span aria-current="page" className="font-extrabold text-white">
              {crumb}
            </span>
          </nav>
          <h1 className="h1-page mt-4">{title}</h1>
          <p className={cn('mt-4 mb-0 max-w-[560px] text-[17px] leading-[1.65] md:text-lg', t.soft)}>{description}</p>
          {children}
        </div>
        <div className="relative mx-auto w-full max-w-[520px] p-3.5 lg:max-w-none">
          <Blob className="-bottom-1 -left-1.5 h-[100px] w-[100px] bg-yellow" />
          <Star className={cn('-top-3.5 -right-2 z-[2]', starClass)} />
          <div className="relative aspect-[16/10] -rotate-2 overflow-hidden rounded-block border-[6px] border-white bg-media shadow-[0_18px_40px_rgba(11,18,32,.22)]">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 500px, (min-width: 640px) 520px, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
