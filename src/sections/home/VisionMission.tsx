import { Blob, Star } from '@/components/Decor'
import { accentAt, Pill } from '@/components/Pill'
import { missions, vision } from '@/content/company'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

/** Visi dan misi di latar ungu (Beranda). */
export function VisionMission() {
  return (
    <section aria-label="Visi dan misi" className="on-dark relative overflow-hidden bg-purple py-16 text-white md:py-24">
      <Blob className="-right-20 -bottom-20 h-[260px] w-[260px] bg-yellow" />
      <Star size={72} className="top-9 left-[6%] hidden text-green md:block" />
      <div className="wrap relative grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div {...aos(0)}>
          <Pill tone="yellow">VISI</Pill>
          <p className="font-display mt-[18px] mb-0 text-[28px] leading-[1.25] font-black md:text-4xl">{vision}</p>
        </div>
        <div {...aos(1)}>
          <Pill tone="green">MISI</Pill>
          <ol className="mt-[18px] mb-0 flex list-none flex-col gap-3.5 p-0">
            {missions.map((m, i) => (
              <li key={m} className="flex items-center gap-4 rounded-[18px] bg-white/12 px-[18px] py-3.5 text-[17px] leading-normal">
                <span className={cn('font-display flex h-9 w-9 flex-none items-center justify-center rounded-full font-black', accentAt(i))}>{i + 1}</span>
                {m}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
