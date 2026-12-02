import { Blob, Wave } from '@/components/Decor'
import { SectionHeading } from '@/components/SectionHeading'
import { journey } from '@/content/company'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

/** Warna tahun berurutan (varian gelap supaya terbaca di kartu putih). */
const yearColors = ['text-primary', 'text-orange-deep', 'text-green-deep', 'text-purple']

/** Timeline ringkas di latar kuning. Kartu terakhir gelap dengan tahun kuning. */
export function Journey() {
  const last = journey.length - 1
  return (
    <section className="section-y relative overflow-hidden bg-yellow">
      <Blob className="-top-[90px] -left-[90px] h-60 w-60 border-[40px] border-yellow-ring" />
      <Wave width={170} strokeWidth={8} className="top-14 right-[5%] hidden text-primary md:block" />
      <div className="wrap relative">
        <SectionHeading eyebrow="Perjalanan kami" tone="ink" size="lg" title="Tumbuh pelan, tetap kecil di kelas" />
        <ol className="mt-[52px] mb-0 grid list-none grid-cols-2 gap-4 p-0 md:grid-cols-3 lg:grid-cols-6">
          {journey.map((j, i) => {
            const end = i === last
            return (
              <li key={j.year} {...aos(i)} className={cn('rounded-[22px] p-[22px]', end ? 'on-dark bg-ink text-white' : 'bg-white')}>
                <p className={cn('font-display m-0 text-[26px] font-black', end ? 'text-yellow' : yearColors[i % yearColors.length])}>{j.year}</p>
                <p className={cn('mt-2.5 mb-0 text-[15px] leading-[1.55]', end ? 'text-on-primary' : 'text-body')}>{j.text}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
