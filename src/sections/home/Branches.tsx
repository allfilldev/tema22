import Image from 'next/image'
import Link from 'next/link'
import { SectionHeading } from '@/components/SectionHeading'
import { branches } from '@/content/branches'
import { branchTone } from '@/content/branchTone'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

/** Kartu cabang 16:10 dengan garis atas warna cabang. */
export function Branches() {
  return (
    <section className="section-y bg-surface">
      <div className="wrap">
        <SectionHeading
          eyebrow="Cabang"
          tone="blue"
          size="lg"
          title="Kunjungi cabang kami"
          aside={
            <Link href="/cabang" className="text-base font-extrabold no-underline">
              Lihat detail cabang
            </Link>
          }
        />
        <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {branches.map((b, i) => {
            const t = branchTone[b.id]
            return (
              <Link
                key={b.id}
                {...aos(i)}
                href={`/cabang#${b.id}`}
                className={cn('group overflow-hidden rounded-[26px] border-t-8 bg-white text-ink no-underline hover:text-ink', t.border)}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-media">
                  <Image
                    src={b.image.src}
                    alt={b.imageCardAlt}
                    fill
                    sizes="(min-width: 1024px) 370px, (min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="px-6 pt-[22px] pb-[26px]">
                  <span className={cn('caps inline-block rounded-full px-2.5 py-1 text-xs font-extrabold', t.pill)}>
                    {b.isHeadOffice ? 'KANTOR PUSAT' : 'CABANG'}
                  </span>
                  <h3 className="mt-2.5 mb-0 text-[22px] font-black group-hover:text-primary">{b.name}</h3>
                  <p className="mt-2 mb-0 text-[15px] leading-[1.55] text-body">{b.addressShort}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
