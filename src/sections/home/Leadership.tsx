import Image from 'next/image'
import Link from 'next/link'
import { SectionHeading } from '@/components/SectionHeading'
import { team } from '@/content/team'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

/** Warna bayangan pejal di belakang foto. */
const backings = ['bg-yellow', 'bg-green', 'bg-orange']

/** Tiga pimpinan teratas. */
export function Leadership() {
  return (
    <section className="section-y">
      <div className="wrap">
        <SectionHeading
          eyebrow="Tim pimpinan"
          tone="orange"
          size="lg"
          title="Orang di balik Asah"
          aside={
            <Link href="/pengajar" className="text-base font-extrabold no-underline">
              Kenali tutor kami
            </Link>
          }
        />
        <div className="mt-11 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {team.slice(0, 3).map((m, i) => (
            <div key={m.name} {...aos(i)}>
              <div className="relative pr-3.5 pb-3.5">
                <div aria-hidden="true" className={cn('absolute inset-[14px_0_0_14px] rounded-block', backings[i % backings.length])} />
                <div className="relative aspect-[4/5] overflow-hidden rounded-block bg-media">
                  <Image src={m.image.src} alt={m.image.alt} fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 100vw" className="object-cover object-[center_18%]" />
                </div>
              </div>
              <h3 className="mt-[18px] mb-0 text-[22px] font-black">{m.name}</h3>
              <p className="mt-1 mb-0 text-[15px] font-bold text-primary">{m.role}</p>
              <p className="mt-2 mb-0 text-[15px] leading-[1.6] text-body">{m.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
