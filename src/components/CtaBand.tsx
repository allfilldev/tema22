import { Button } from './Button'
import { aos } from '@/lib/aos'

type Props = {
  /** Judul sebelum kata yang disorot. */
  lead: string
  /** Kata dengan stabilo kuning, misal "gratis." */
  highlight: string
  text: string
  href: string
  label?: string
}

/** Kotak CTA kuning di akhir halaman Program dan detail program. */
export function CtaBand({ lead, highlight, text, href, label = 'Daftar Kelas Gratis' }: Props) {
  return (
    <section className="pb-16 md:pb-24">
      <div className="wrap">
        <div {...aos(0, 'zoom-in')} className="rounded-[36px] bg-yellow px-6 py-12 text-center md:px-10 md:py-16">
          <h2 className="mx-auto max-w-[700px] text-[34px] leading-[1.03] font-black tracking-[-0.015em] md:text-5xl">
            {lead}{' '}
            <span className="bg-[linear-gradient(180deg,transparent_60%,#ffffff_60%)] px-1">{highlight}</span>
          </h2>
          <p className="mx-auto mt-4 mb-0 max-w-[520px] text-[17px] leading-[1.6] text-body">{text}</p>
          <Button href={href} className="mt-7 px-[30px] py-[17px] text-[17px]">
            {label}
          </Button>
        </div>
      </div>
    </section>
  )
}
