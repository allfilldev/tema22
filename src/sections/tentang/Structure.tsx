import Image from 'next/image'
import Link from 'next/link'
import { SectionHeading } from '@/components/SectionHeading'
import { team } from '@/content/team'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

/** Warna bingkai foto berurutan. */
const rings = ['border-yellow', 'border-orange', 'border-green', 'border-primary', 'border-purple']

/** Lima pimpinan dengan foto bulat berbingkai warna. */
export function Structure() {
  return (
    <section className="section-y bg-surface">
      <div className="wrap">
        <SectionHeading eyebrow="Struktur lembaga" tone="orange" title="Tim pimpinan Asah" center />
        <div className="mt-[52px] grid grid-cols-2 justify-center gap-x-5 gap-y-10 sm:grid-cols-3 lg:flex lg:flex-wrap">
          {team.map((m, i) => (
            <div key={m.name} {...aos(i)} className="text-center lg:w-[204px]">
              <div className={cn('relative mx-auto aspect-square max-w-[220px] overflow-hidden rounded-full border-[6px] bg-[#E1E6EE]', rings[i % rings.length])}>
                <Image src={m.image.src} alt={m.image.alt} fill sizes="(min-width: 1024px) 204px, (min-width: 640px) 30vw, 45vw" className="object-cover object-[center_18%]" />
              </div>
              <h3 className="mt-[18px] mb-0 text-lg">{m.name}</h3>
              <p className="mt-1 mb-0 text-sm font-semibold text-primary">{m.role}</p>
            </div>
          ))}
        </div>
        <p className="mt-9 mb-0 text-center text-base text-body">
          Cabang Banyumanik dipimpin langsung oleh kantor pusat.{' '}
          <Link href="/pengajar" className="font-bold">
            Lihat tim tutor
          </Link>
        </p>
      </div>
    </section>
  )
}
