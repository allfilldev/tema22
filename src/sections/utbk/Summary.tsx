import Image from 'next/image'
import Link from 'next/link'
import { IconCheck } from '@/components/icons'
import { Pill } from '@/components/Pill'
import type { ProgramDetail } from '@/content/programDetail'
import { daftarHref } from '@/content/programs'
import { formatRupiahShort } from '@/lib/format'
import { buildWaUrl } from '@/lib/wa'
import { aos } from '@/lib/aos'

/** Ringkasan program (chip + foto) dan kartu harga di samping. */
export function Summary({ detail }: { detail: ProgramDetail }) {
  const { summary: s, priceCard: c } = detail
  return (
    <section className="pt-14 pb-6 md:pt-[72px]">
      <div className="wrap grid items-start gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="min-w-0" {...aos(0)}>
          <Pill tone="yellow">{s.eyebrow}</Pill>
          <h2 className="h2-section mt-3.5 md:text-[40px]">{s.title}</h2>
          <ul className="mt-7 mb-0 flex list-none flex-wrap gap-2 p-0">
            {s.chips.map((chip) => (
              <li key={chip} className="rounded-btn border border-line-strong bg-white px-3.5 py-[9px] text-[15px] font-semibold">
                {chip}
              </li>
            ))}
          </ul>
          <div className="relative mt-9 aspect-video overflow-hidden rounded-[24px] bg-media">
            <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
          </div>
        </div>
        <aside aria-label="Biaya program" {...aos(1)} className="rounded-[24px] border border-line bg-white p-7 shadow-[0_20px_50px_rgba(11,18,32,.07)]">
          <p className="caps m-0 text-xs text-muted">BIAYA PER BULAN</p>
          <dl className="mt-3.5 mb-0 flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between rounded-input border-2 border-primary px-4 py-3.5">
              <dt className="font-semibold">Tatap muka</dt>
              <dd className="m-0 text-[28px] font-extrabold tracking-[-0.03em]">{formatRupiahShort(c.offline)}</dd>
            </div>
            <div className="flex items-baseline justify-between rounded-input border border-line px-4 py-3.5">
              <dt className="font-semibold">Online</dt>
              <dd className="m-0 text-[22px] font-extrabold tracking-[-0.02em]">{formatRupiahShort(c.online)}</dd>
            </div>
          </dl>
          <ul className="mt-[22px] mb-0 flex list-none flex-col gap-3 border-t border-dashed border-line-strong p-0 pt-5 text-[15px]">
            {c.features.map((f) => (
              <li key={f} className="flex gap-2.5">
                <IconCheck size={18} strokeWidth={2.4} className="mt-0.5 flex-none text-primary" />
                {f}
              </li>
            ))}
          </ul>
          <Link
            href={daftarHref(detail.slug)}
            className="mt-6 flex min-h-11 items-center justify-center rounded-xl bg-primary p-[15px] text-base font-semibold text-white no-underline hover:bg-primary-hover hover:text-white"
          >
            Coba kelas gratis
          </Link>
          <a
            href={buildWaUrl(c.askMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 flex min-h-11 items-center justify-center rounded-xl border-[1.5px] border-line-strong p-3.5 text-base font-semibold text-ink no-underline hover:border-ink hover:text-ink"
          >
            Tanya admin
          </a>
          <p className="mt-4 mb-0 text-[13px] leading-normal text-muted">{c.note}</p>
        </aside>
      </div>
    </section>
  )
}
