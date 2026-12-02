import { Faq } from '@/components/Faq'
import { Pill, type Tone } from '@/components/Pill'
import type { Faq as FaqItem } from '@/content/types'
import { aos } from '@/lib/aos'

type Props = {
  eyebrow: string
  title: string
  items: FaqItem[]
  tone?: Tone
  className?: string
}

/** FAQ bergaris di tengah, lebar 820 px. Dipakai di Program dan detail program. */
export function FaqSection({ eyebrow, title, items, tone = 'yellow', className }: Props) {
  return (
    <section className={className}>
      <div className="mx-auto box-border max-w-[820px] px-5 sm:px-8">
        <div className="text-center">
          <Pill tone={tone}>{eyebrow}</Pill>
        </div>
        <h2 className="h2-section mt-3 text-center md:text-[40px]">{title}</h2>
        <div {...aos()}>
          <Faq items={items} variant="lines" className="mt-10" />
        </div>
      </div>
    </section>
  )
}
