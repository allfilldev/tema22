import type { ProgramDetail } from '@/content/programDetail'
import { accentAt, Pill, type Tone } from '@/components/Pill'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

/** Warna kotak tanggal berurutan. */
const dateSeq: Tone[] = ['yellow', 'orange', 'green', 'white']

/** Kalender tryout di latar biru dengan kotak tanggal berwarna. */
export function Tryouts({ detail }: { detail: ProgramDetail }) {
  const t = detail.tryouts
  return (
    <section className="on-dark bg-primary py-16 text-white md:py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Pill tone="yellow">KALENDER TRYOUT</Pill>
            <h2 className="h2-section mt-3">{t.title}</h2>
          </div>
          <p className="m-0 max-w-[380px] text-base leading-[1.6] text-on-primary">{t.text}</p>
        </div>
        <ul className="mt-10 mb-0 grid list-none gap-3.5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, i) => (
            <li key={item.title} {...aos(i)} className="flex items-center gap-[18px] rounded-[18px] bg-white/14 p-[22px]">
              <span
                className={cn('flex h-16 w-16 flex-none flex-col items-center justify-center rounded-input', accentAt(i, dateSeq))}
              >
                <span className="text-2xl leading-none font-extrabold">{item.day}</span>
                <span className="caps text-[11px]">{item.month}</span>
              </span>
              <span>
                <span className="block font-bold">{item.title}</span>
                <span className="caps mt-1 block text-xs text-on-primary">{item.when}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
