import Image from 'next/image'
import Link from 'next/link'
import { toneClass, type Tone } from '@/components/Pill'
import { SectionHeading } from '@/components/SectionHeading'
import { programHref, programs } from '@/content/programs'
import type { ProgramSlug } from '@/content/types'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

/** Warna kartu dan label per program. `soft` = warna teks ringkasan. */
const cardStyle: Record<ProgramSlug, { card: string; label: Tone; soft: string; dark: boolean }> = {
  'smp-kelas-9': { card: 'bg-green text-ink', label: 'white', soft: 'text-ink', dark: false },
  'sma-kelas-10-11': { card: 'bg-orange text-ink', label: 'white', soft: 'text-ink', dark: false },
  'kelas-12-utbk': { card: 'bg-primary text-white', label: 'yellow', soft: 'text-on-primary', dark: true },
  'gap-year': { card: 'bg-purple text-white', label: 'green', soft: 'text-on-purple', dark: true },
}

/** Empat kartu program berwarna. */
export function Programs() {
  return (
    <section className="section-y">
      <div className="wrap">
        <SectionHeading
          eyebrow="Program"
          tone="green"
          size="lg"
          title="Pilih program yang pas"
          aside={
            <Link href="/program" className="text-base font-extrabold no-underline">
              Lihat semua program
            </Link>
          }
        />
        <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p, i) => {
            const st = cardStyle[p.slug]
            return (
              <article key={p.slug} {...aos(i)} className={cn('flex flex-col rounded-block p-3', st.card, st.dark && 'on-dark')}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-media">
                  <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col px-2.5 pt-[18px] pb-2.5">
                  <span className={cn('caps self-start rounded-full px-3 py-[5px] text-xs font-extrabold', toneClass[st.label])}>{p.label}</span>
                  <h3 className="mt-3 mb-0 text-[23px] font-black">{p.title}</h3>
                  <p className={cn('mt-2 mb-0 text-[15px] leading-[1.6]', st.soft)}>{p.summary}</p>
                  <Link
                    href={programHref(p)}
                    className={cn('mt-auto pt-4 text-[15px] font-extrabold', st.dark ? 'text-white hover:text-white' : 'text-ink hover:text-ink')}
                    aria-label={`Selengkapnya tentang ${p.title}`}
                  >
                    Selengkapnya
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
