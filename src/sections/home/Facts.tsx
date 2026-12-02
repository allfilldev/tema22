import { accentAt } from '@/components/Pill'
import { facts } from '@/content/company'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

/** Empat kartu fakta berwarna yang menumpuk di bawah hero. */
export function Facts() {
  return (
    <section aria-label="Fakta lembaga" className="relative -mt-20">
      <dl className="wrap m-0 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {facts.map((f, i) => (
          <div
            key={f.label}
            {...aos(i)}
            className={cn('flex flex-col-reverse rounded-[24px] px-5 py-6 shadow-[0_18px_40px_rgba(11,18,32,.12)] md:px-7 md:py-[26px]', accentAt(i))}
          >
            <dt className="mt-2 text-sm font-bold md:text-[15px]">{f.label}</dt>
            <dd className="font-display m-0 text-[36px] leading-none font-black md:text-[44px]">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
