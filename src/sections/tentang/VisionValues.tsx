import { accentAt, Pill } from '@/components/Pill'
import { missions, values, vision } from '@/content/company'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

/** Warna kartu nilai: kuning, oranye, hijau, biru. */
const valueSeq = ['yellow', 'orange', 'green', 'blue'] as const

/** Visi (kartu biru), misi (kartu putih), dan empat nilai berwarna di latar abu. */
export function VisionValues() {
  return (
    <section aria-label="Visi, misi, dan nilai" className="section-y bg-surface">
      <div className="wrap">
        <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
          <div className="on-dark rounded-block bg-primary p-8 text-white md:p-11" {...aos(0)}>
            <Pill tone="yellow">VISI</Pill>
            <p className="mt-4 mb-0 text-[26px] leading-[1.3] font-bold tracking-[-0.02em] md:text-[32px]">{vision}</p>
          </div>
          <div className="rounded-block bg-white p-8 md:p-11" {...aos(1)}>
            <Pill tone="green">MISI</Pill>
            <ol className="mt-5 mb-0 flex list-none flex-col gap-4 p-0">
              {missions.map((m, i) => (
                <li key={m} className="flex gap-3.5 text-base leading-[1.6]">
                  <span className={cn('flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full text-sm font-black', accentAt(i))}>{i + 1}</span>
                  {m}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => {
            const dark = valueSeq[i % valueSeq.length] === 'blue'
            return (
              <div key={v.title} {...aos(i)} className={cn('rounded-[26px] p-7', accentAt(i, [...valueSeq]), dark && 'on-dark')}>
                <p className="m-0 text-[13px] font-bold tracking-[.08em]">NILAI {i + 1}</p>
                <h3 className="mt-2.5 mb-0 text-[19px]">{v.title}</h3>
                <p className={cn('mt-2 mb-0 text-[15px] leading-[1.6]', dark ? 'text-on-primary' : 'text-[#1F2937]')}>{v.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
