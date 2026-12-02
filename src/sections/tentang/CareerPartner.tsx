import Link from 'next/link'
import { Pill } from '@/components/Pill'
import { buildWaUrl, waMessages } from '@/lib/wa'
import { aos } from '@/lib/aos'

/** Dua kartu: karier tutor (biru) dan kerja sama sekolah (kuning). */
export function CareerPartner() {
  return (
    <section className="pb-16 md:pb-[104px]">
      <div className="wrap grid gap-5 lg:grid-cols-2">
        <div {...aos(0)} className="on-dark flex flex-col rounded-block bg-primary p-8 text-white md:p-11">
          <Pill tone="yellow" className="self-start">KARIER</Pill>
          <h2 className="mt-3 mb-0 text-[28px] leading-[1.15] font-black tracking-[-0.02em] md:text-[32px]">Bergabung sebagai tutor</h2>
          <p className="mt-3 mb-0 text-base leading-[1.6] text-on-primary">Kami membuka posisi tutor paruh waktu untuk subtes UTBK dan mapel SMP.</p>
          <Link href="/pengajar#karier" className="mt-auto self-start pt-7 text-base font-bold text-white no-underline hover:text-white hover:underline">
            Lihat persyaratan
          </Link>
        </div>
        <div {...aos(1)} className="flex flex-col rounded-block bg-yellow p-8 md:p-11">
          <Pill tone="ink" className="self-start">KERJA SAMA</Pill>
          <h2 className="mt-3 mb-0 text-[28px] leading-[1.15] font-black tracking-[-0.02em] md:text-[32px]">Untuk sekolah dan komunitas</h2>
          <p className="mt-3 mb-0 text-base leading-[1.6] text-[#3A3200]">
            Tryout bersama, sesi strategi SNBT, atau kelas tambahan di sekolah. Hubungi kami untuk diskusi.
          </p>
          <a
            href={buildWaUrl(waMessages.partnership)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto self-start pt-7 text-base font-bold text-ink no-underline hover:text-ink hover:underline"
          >
            Hubungi kami
          </a>
        </div>
      </div>
    </section>
  )
}
