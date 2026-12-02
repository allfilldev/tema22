import Image from 'next/image'
import Link from 'next/link'
import type { ProgramDetail } from '@/content/programDetail'
import { getTutors } from '@/content/tutors'
import { aos } from '@/lib/aos'

/** Tutor yang mengajar program ini dan satu kutipan siswa. */
export function TutorsQuote({ detail }: { detail: ProgramDetail }) {
  const list = getTutors(detail.tutorNames)
  return (
    <section className="py-16 md:py-24">
      <div className="wrap grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="min-w-0" {...aos(0)}>
          <h2 className="pill-label bg-yellow font-sans text-ink">TUTOR PROGRAM INI</h2>
          <ul className="mt-6 mb-0 flex list-none flex-col gap-2.5 p-0">
            {list.map((t) => (
              <li key={t.name} className="flex items-center gap-4 rounded-[18px] border border-line p-3.5">
                <Image src={t.image.src} alt={t.image.alt} width={64} height={64} className="h-16 w-16 flex-none rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <h3 className="m-0 text-[17px]">{t.name}</h3>
                  <p className="mt-[3px] mb-0 text-sm text-body">{t.subjects}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/pengajar" className="mt-[18px] inline-block text-[15px] font-semibold">
            Lihat semua tutor
          </Link>
        </div>
        <figure {...aos(1)} className="m-0 flex flex-col gap-6 rounded-[24px] bg-yellow p-7 md:p-9">
          <figcaption className="caps order-first text-xs text-ink">{detail.quote.meta}</figcaption>
          <blockquote className="m-0 text-xl leading-[1.5] font-semibold tracking-[-0.01em] md:text-2xl">{detail.quote.text}</blockquote>
        </figure>
      </div>
    </section>
  )
}
