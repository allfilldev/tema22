import Image from 'next/image'
import { accentAt, type Tone } from '@/components/Pill'
import { SectionHeading } from '@/components/SectionHeading'
import { news } from '@/content/news'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

/** Warna label kategori berurutan. */
const categorySeq: Tone[] = ['yellow', 'green', 'orange']

/** Kartu Kabar statis, tanpa link (PRD, pertanyaan terbuka no. 8). */
export function News() {
  return (
    <section className="section-y bg-surface">
      <div className="wrap">
        <SectionHeading eyebrow="Kabar Asah" tone="purple" size="lg" title="Kegiatan terbaru" />
        <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {news.map((n, i) => (
            <article key={n.title} {...aos(i)} className="overflow-hidden rounded-[26px] bg-white">
              <div className="relative aspect-[16/10] bg-media">
                <Image src={n.image.src} alt={n.image.alt} fill sizes="(min-width: 1024px) 370px, (min-width: 768px) 45vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <p className="m-0 text-[13px] text-muted">
                  <span className={cn('mr-1.5 inline-block rounded-full px-2.5 py-[3px] font-extrabold', accentAt(i, categorySeq))}>{n.category}</span>
                  {n.date}
                </p>
                <h3 className="mt-3 mb-0 text-xl leading-[1.3] font-black">{n.title}</h3>
                <p className="mt-2 mb-0 text-[15px] leading-[1.6] text-body">{n.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
