import Image from 'next/image'
import { SectionHeading } from '@/components/SectionHeading'
import { testimonials } from '@/content/testimonials'
import type { Testimonial } from '@/content/types'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

type Props = {
  items?: Testimonial[]
  eyebrow?: string
  title?: string
  className?: string
}

/** Gaya kartu berurutan: latar, warna tanda kutip, bingkai foto, warna keterangan. */
const cardStyles = [
  { card: 'on-dark bg-primary text-white', mark: 'text-yellow', ring: 'border-yellow', meta: 'text-on-primary' },
  { card: 'bg-yellow text-ink', mark: 'text-primary', ring: 'border-white', meta: 'text-[#3A3200]' },
  { card: 'bg-green text-ink', mark: 'text-white', ring: 'border-white', meta: 'text-[#05301F]' },
]

/** Kartu testimoni siswa berwarna. */
export function Testimonials({ items = testimonials, eyebrow = 'Cerita siswa', title = 'Kata mereka tentang Asah', className }: Props) {
  return (
    <section className={cn('section-y', className)}>
      <div className="wrap">
        <SectionHeading eyebrow={eyebrow} tone="green" size="lg" title={title} center />
        <div className="mt-[52px] grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((t, i) => {
            const st = cardStyles[i % cardStyles.length]
            return (
              <figure key={t.name} {...aos(i)} className={cn('m-0 flex flex-col gap-[18px] rounded-block p-[30px]', st.card)}>
                <span aria-hidden="true" className={cn('font-display text-[64px] leading-[.6] font-black', st.mark)}>
                  “
                </span>
                <blockquote className="m-0 text-[17px] leading-[1.65]">{t.quote}</blockquote>
                <figcaption className="mt-auto flex items-center gap-3.5">
                  <Image
                    src={t.image.src}
                    alt={t.image.alt}
                    width={52}
                    height={52}
                    className={cn('h-[52px] w-[52px] flex-none rounded-full border-[3px] object-cover', st.ring)}
                  />
                  <span>
                    <span className="block font-extrabold">{t.name}</span>
                    <span className={cn('block text-sm', st.meta)}>{t.meta}</span>
                  </span>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
