import Image from 'next/image'
import Link from 'next/link'
import { Star } from '@/components/Decor'
import { IconArrowRight } from '@/components/icons'
import { Pill } from '@/components/Pill'
import { founderNote as f } from '@/content/company'
import { aos } from '@/lib/aos'

/** Sambutan pendiri: foto dengan bayangan biru pejal, kutipan di kotak kuning. */
export function Founder() {
  return (
    <section className="pt-20 pb-16 md:pt-28 md:pb-[104px]">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-[72px]">
        <div className="relative mx-auto w-full max-w-[480px] pr-[18px] pb-[18px] lg:max-w-none" {...aos(0, 'fade-right')}>
          <div aria-hidden="true" className="absolute inset-[18px_0_0_18px] rounded-[32px] bg-primary" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-media">
            <Image src={f.image.src} alt={f.image.alt} fill sizes="(min-width: 1024px) 500px, (min-width: 640px) 460px, 100vw" className="object-cover object-[center_18%]" />
          </div>
          <div className="absolute right-9 bottom-9 left-[18px] rounded-[18px] bg-white px-5 py-4 shadow-[0_12px_30px_rgba(11,18,32,.15)]">
            <p className="font-display m-0 text-[19px] font-black">{f.name}</p>
            <p className="mt-1 mb-0 text-sm text-body">{f.role}</p>
          </div>
          <Star size={56} className="-top-5 -right-2 text-yellow" />
        </div>
        <div className="min-w-0" {...aos(1, 'fade-left')}>
          <Pill tone="orange">{f.eyebrow}</Pill>
          <h2 className="h2-section mt-4 md:text-[46px]">{f.title}</h2>
          {f.paragraphs.map((p, i) => (
            <p key={i} className={`${i === 0 ? 'mt-[22px]' : 'mt-4'} mb-0 text-[17px] leading-[1.75] text-body`}>
              {p}
            </p>
          ))}
          <blockquote className="font-display mx-0 mt-7 mb-0 rounded-[20px] bg-yellow px-6 py-5 text-[19px] leading-[1.45] font-extrabold md:text-[21px]">
            {f.quote}
          </blockquote>
          <Link href="/tentang" className="mt-[30px] inline-flex min-h-11 items-center gap-2 text-base font-extrabold no-underline">
            Selengkapnya tentang kami
            <IconArrowRight size={18} strokeWidth={2.4} />
          </Link>
        </div>
      </div>
    </section>
  )
}
