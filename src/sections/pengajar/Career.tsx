import { IconCheck, IconWhatsApp } from '@/components/icons'
import { Pill } from '@/components/Pill'
import { careerRequirements } from '@/content/tutors'
import { buildWaUrl, waMessages } from '@/lib/wa'
import { aos } from '@/lib/aos'

/** Ajakan melamar sebagai tutor. Anchor #karier dipakai footer dan Tentang. */
export function Career() {
  return (
    <section id="karier" className="py-16 md:py-24">
      <div className="wrap">
        <div {...aos(0, 'zoom-in')} className="on-dark flex flex-wrap items-center justify-between gap-10 rounded-block bg-purple p-8 text-white md:p-14">
          <div className="min-w-0 flex-[1_1_420px]">
            <Pill tone="yellow">KARIER</Pill>
            <h2 className="h2-section mt-3">Mau mengajar di Asah?</h2>
            <p className="mt-3.5 mb-0 text-[17px] leading-[1.6] text-on-purple">
              Kami membuka posisi tutor paruh waktu untuk semua subtes UTBK dan mapel SMP.
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_320px]">
            <ul className="m-0 flex list-none flex-col gap-3 p-0 text-base">
              {careerRequirements.map((r) => (
                <li key={r} className="flex gap-2.5">
                  <IconCheck size={18} strokeWidth={2.4} className="mt-[3px] flex-none text-yellow" />
                  {r}
                </li>
              ))}
            </ul>
            <a
              href={buildWaUrl(waMessages.career)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-[22px] py-3.5 text-base font-semibold text-ink no-underline hover:bg-white/90 hover:text-ink"
            >
              <IconWhatsApp size={18} />
              Kirim CV lewat WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
