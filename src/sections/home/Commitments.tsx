import { IconCap, IconChart, IconChat, IconUsers } from '@/components/icons'
import { accentAt } from '@/components/Pill'
import { SectionHeading } from '@/components/SectionHeading'
import { commitments, type CommitmentIcon } from '@/content/company'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

const icons: Record<CommitmentIcon, typeof IconUsers> = { users: IconUsers, cap: IconCap, chart: IconChart, chat: IconChat }
/** Garis bawah kartu mengikuti warna ikon. */
const borders = ['border-yellow', 'border-orange', 'border-green', 'border-purple']

export function Commitments() {
  return (
    <section className="section-y bg-surface">
      <div className="wrap">
        <SectionHeading eyebrow="Komitmen kami" title="Yang kami jaga di setiap kelas" size="lg" center />
        <div className="mt-[52px] grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((c, i) => {
            const Icon = icons[c.icon]
            return (
              <div key={c.title} {...aos(i)} className={cn('rounded-[26px] border-b-[6px] bg-white p-[30px]', borders[i % borders.length])}>
                <span className={cn('flex h-14 w-14 items-center justify-center rounded-[18px]', accentAt(i))}>
                  <Icon size={26} strokeWidth={2.2} />
                </span>
                <h3 className="mt-5 mb-0 text-[21px] font-black">{c.title}</h3>
                <p className="mt-2 mb-0 text-[15px] leading-[1.6] text-body">{c.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
