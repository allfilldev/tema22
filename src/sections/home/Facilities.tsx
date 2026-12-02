import Image from 'next/image'
import { accentAt, type Tone } from '@/components/Pill'
import { SectionHeading } from '@/components/SectionHeading'
import { facilities } from '@/content/gallery'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

/** Warna label foto berurutan. */
const captionSeq: Tone[] = ['yellow', 'orange', 'green', 'white', 'purple']

export function Facilities() {
  return (
    <section className="section-y">
      <div className="wrap">
        <SectionHeading
          eyebrow="Fasilitas"
          tone="blue"
          size="lg"
          title="Ruang belajar yang nyaman"
          aside={<p className="m-0 max-w-[420px] text-[17px] leading-[1.6] text-body">Ruang kelas, klinik soal, dan area belajar mandiri tersedia di ketiga cabang.</p>}
        />
        <div className="mt-11 grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[230px] md:gap-4 lg:grid-cols-4">
          {facilities.map((f, i) => {
            const big = i === 0
            return (
              <figure key={f.src} {...aos(i, 'zoom-in')} className={cn('relative m-0 overflow-hidden rounded-block bg-media', big && 'col-span-2 row-span-2')}>
                <Image
                  src={f.src}
                  alt={f.alt}
                  fill
                  sizes={big ? '(min-width: 1024px) 570px, 100vw' : '(min-width: 1024px) 280px, 50vw'}
                  className="object-cover"
                />
                <figcaption
                  className={cn(
                    'absolute rounded-full font-extrabold',
                    accentAt(i, captionSeq),
                    big ? 'bottom-[18px] left-[18px] px-[18px] py-[9px] text-[15px]' : 'bottom-3.5 left-3.5 px-3.5 py-[7px] text-sm',
                  )}
                >
                  {f.label}
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
