import type { ProgramDetail } from '@/content/programDetail'
import { Pill } from '@/components/Pill'
import { cn } from '@/lib/cn'
import { toneBg } from './tones'
import { aos } from '@/lib/aos'

/** Porsi materi per subtes dalam bar horizontal. */
export function Portion({ detail }: { detail: ProgramDetail }) {
  const p = detail.portion
  const max = Math.max(...p.items.map((i) => i.sessions))
  return (
    <section className="bg-surface py-16 md:py-24">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        <div {...aos(0)}>
          <Pill tone="orange">PORSI MATERI</Pill>
          <h2 className="h2-section mt-3">{p.title}</h2>
          <p className="mt-4 mb-0 text-[17px] leading-[1.6] text-body">{p.text}</p>
        </div>
        <ul {...aos(1)} className="m-0 flex list-none flex-col gap-4 rounded-[24px] bg-white p-6 md:p-7">
          {p.items.map((item) => (
            <li key={item.label} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 sm:grid-cols-[220px_1fr_56px]">
              <span className="text-[15px] font-semibold">{item.label}</span>
              <span className="caps text-right text-[13px] sm:order-last">{item.sessions} sesi</span>
              <span aria-hidden="true" className="col-span-2 h-3 rounded-md bg-[#EDF0F5] sm:col-span-1">
                <span className={cn('block h-full rounded-md', toneBg[item.tone])} style={{ width: `${(item.sessions / max) * 100}%` }} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
