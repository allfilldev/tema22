import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/Button'
import { Pill, type Tone } from '@/components/Pill'
import { daftarHref } from '@/content/programs'
import type { Program, ProgramSlug } from '@/content/types'
import { cn } from '@/lib/cn'
import { formatRupiahShort } from '@/lib/format'
import { aos } from '@/lib/aos'

type Props = {
  program: Program
  /** Foto di kiri (blok genap). Di HP foto selalu di atas teks. */
  reverse?: boolean
}

/** Warna label dan bayangan pejal foto per program. */
const accents: Record<ProgramSlug, { label: Tone; shadow: string }> = {
  'smp-kelas-9': { label: 'yellow', shadow: 'shadow-[16px_16px_0_var(--color-green)]' },
  'sma-kelas-10-11': { label: 'green', shadow: 'shadow-[16px_16px_0_var(--color-orange)]' },
  'kelas-12-utbk': { label: 'yellow', shadow: 'shadow-[16px_16px_0_var(--color-yellow)]' },
  'gap-year': { label: 'orange', shadow: 'shadow-[16px_16px_0_var(--color-primary)]' },
}

/**
 * Satu blok program. Program dengan halaman detail tampil ungu (sorotan),
 * lengkap dengan tombol ke detail.
 */
export function ProgramBlock({ program: p, reverse }: Props) {
  const dark = p.hasDetail
  const a = accents[p.slug]
  return (
    <section
      id={p.slug}
      aria-labelledby={`${p.slug}-title`}
      className={cn('py-16 md:py-[88px]', dark ? 'on-dark bg-purple text-white' : 'border-b border-line')}
    >
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="min-w-0" {...aos(0)}>
          <Pill tone={a.label}>{p.programLabel}</Pill>
          <h2 id={`${p.slug}-title`} className="mt-3 mb-0 text-[32px] leading-[1.05] font-black tracking-[-0.015em] md:text-[40px]">
            {p.title}
          </h2>
          <p className={cn('mt-3.5 mb-0 text-[17px] leading-[1.6]', dark ? 'text-on-purple' : 'text-body')}>{p.description}</p>
          <dl className="mt-7 mb-0 grid gap-2.5 sm:grid-cols-2">
            {p.facts.map((f) => (
              <div key={f.label} className={cn('rounded-input px-4 py-3.5', dark ? 'bg-white/14' : 'bg-surface')}>
                <dt className={cn('caps text-xs', dark ? 'text-on-purple-muted' : 'text-muted')}>{f.label}</dt>
                <dd className="mt-1 mb-0 font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <p className={cn('m-0 text-[15px]', dark ? 'text-on-purple' : 'text-body')}>
              Mulai{' '}
              <span className={cn('text-[26px] font-extrabold tracking-[-0.02em]', dark ? 'text-white' : 'text-ink')}>
                {formatRupiahShort(p.priceFrom)}
              </span>
              /bulan
            </p>
            {dark ? (
              <>
                <Button href={`/program/${p.slug}`} variant="light" shape="rounded">
                  Lihat detail program
                </Button>
                <Link
                  href={daftarHref(p.slug)}
                  className="border-b-2 border-highlight pb-0.5 text-[15px] font-semibold text-white no-underline hover:text-white"
                >
                  {p.trialLabel}
                </Link>
              </>
            ) : (
              <Button href={daftarHref(p.slug)} shape="rounded">
                {p.trialLabel}
              </Button>
            )}
          </div>
        </div>
        <div {...aos(1, 'zoom-in')} className={cn('relative order-first mr-4 mb-4 aspect-[4/3] min-w-0 overflow-hidden rounded-[24px] lg:mr-0', a.shadow, !reverse && 'lg:order-none', dark ? 'bg-purple-ring' : 'bg-media')}>
          <Image src={p.imageDetail.src} alt={p.imageDetail.alt} fill sizes="(min-width: 1024px) 540px, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  )
}
