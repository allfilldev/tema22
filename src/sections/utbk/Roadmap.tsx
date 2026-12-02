import type { ProgramDetail } from '@/content/programDetail'
import { Pill } from '@/components/Pill'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

/** Warna garis atas tiap tahap berurutan. */
const tops = ['border-primary', 'border-orange', 'border-green', 'border-purple', 'border-yellow']

/** Lima tahap 12 minggu pertama. Label tahap pertama berupa pill ungu. */
export function Roadmap({ detail }: { detail: ProgramDetail }) {
  const r = detail.roadmap
  return (
    <section className="py-16 md:py-24">
      <div className="wrap">
        <Pill tone="blue">12 MINGGU PERTAMA</Pill>
        <h2 className="h2-section mt-3 max-w-[700px]">{r.title}</h2>
        <ol className="mt-12 mb-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-5">
          {r.steps.map((s, i) => (
            <li
              key={s.week}
              {...aos(i)}
              className={cn('border-t-[5px] pt-[18px]', tops[i % tops.length])}
            >
              {i === 0 ? (
                <Pill tone="purple" className="text-xs">
                  {s.week}
                </Pill>
              ) : (
                <p className="caps m-0 text-xs text-muted">{s.week}</p>
              )}
              <h3 className="mt-2 mb-0 text-lg">{s.title}</h3>
              <p className="mt-1.5 mb-0 text-[15px] leading-[1.55] text-body">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
