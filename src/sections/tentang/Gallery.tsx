import Image from 'next/image'
import { accentAt, type Tone } from '@/components/Pill'
import { SectionHeading } from '@/components/SectionHeading'
import { gallery } from '@/content/gallery'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

/** Warna label foto berurutan. */
const captionSeq: Tone[] = ['yellow', 'orange', 'green', 'purple', 'blue']

/** Galeri kegiatan. Foto pertama setinggi dua baris di desktop. */
export function Gallery() {
  return (
    <section className="section-y">
      <div className="wrap">
        <SectionHeading eyebrow="Galeri" tone="blue" title="Kegiatan di Asah" />
        <div className="mt-11 grid auto-rows-[220px] gap-4 sm:grid-cols-2 md:auto-rows-[260px] lg:grid-cols-3">
          {gallery.map((g, i) => (
            <figure key={g.src} {...aos(i, 'zoom-in')} className={cn('relative m-0 overflow-hidden rounded-[22px] bg-media', i === 0 && 'sm:row-span-2')}>
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
              <figcaption className={cn('absolute bottom-4 left-4 rounded-full px-3.5 py-[7px] text-sm font-extrabold', accentAt(i, captionSeq))}>{g.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
