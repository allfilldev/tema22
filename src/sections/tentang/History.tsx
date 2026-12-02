import Image from 'next/image'
import { Pill } from '@/components/Pill'
import { history } from '@/content/company'
import { historyImage } from '@/content/gallery'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

/** Warna titik timeline berurutan; titik terakhir kuning. */
const dots = ['bg-primary', 'bg-orange', 'bg-green', 'bg-purple']

/** Sejarah: foto lama di kiri, timeline vertikal dengan titik berwarna di kanan. */
export function History() {
  const last = history.length - 1
  return (
    <section className="section-y">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        <div {...aos()}>
          <Pill tone="green">Sejarah</Pill>
          <h2 className="h2-section mt-3.5">Perjalanan Asah dari 2014</h2>
          <p className="mt-4 mb-0 text-[17px] leading-[1.7] text-body">
            Setiap langkah kami ambil pelan-pelan, supaya kualitas kelas tidak turun saat lembaga bertambah besar.
          </p>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[22px] bg-media">
            <Image src={historyImage.src} alt={historyImage.alt} fill sizes="(min-width: 1024px) 440px, 100vw" className="object-cover" />
          </div>
        </div>
        <ol className="m-0 list-none border-l-2 border-line p-0">
          {history.map((h, i) => (
            <li key={h.year} {...aos(i)} className={cn('relative pl-9', i !== last && 'pb-9')}>
              <span
                aria-hidden="true"
                className={cn('absolute top-1 -left-[11px] h-5 w-5 rounded-full', i === last ? 'bg-yellow' : dots[i % dots.length])}
              />
              <p className="m-0 text-[15px] font-extrabold text-primary">{h.year}</p>
              <h3 className="mt-1.5 mb-0 text-[21px]">{h.title}</h3>
              <p className="mt-2 mb-0 text-base leading-[1.65] text-body">{h.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
