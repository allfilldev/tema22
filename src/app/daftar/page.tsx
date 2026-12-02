import type { Metadata } from 'next'
import { PageBanner } from '@/components/PageBanner'
import { Pill, type Tone } from '@/components/Pill'
import { WaForm } from '@/components/WaForm'
import { branches } from '@/content/branches'
import { daftarDefaults, daftarGuarantees, daftarSteps, kelasOptions, programInfo, waktuOptions } from '@/content/forms'
import { programs } from '@/content/programs'
import { cn } from '@/lib/cn'
import { aos } from '@/lib/aos'

export const metadata: Metadata = {
  title: 'Daftar Kelas Percobaan',
  description: 'Daftar kelas percobaan gratis di Asah. Isi formulir, lalu pesanmu terbuka di WhatsApp admin.',
}

/** Warna nomor langkah: biru, oranye, hijau, kuning stabilo. */
const stepColors = ['bg-primary text-white', 'bg-orange text-ink', 'bg-green text-ink', 'bg-highlight text-ink']
/** Warna label jaminan berurutan. */
const guaranteeSeq: Tone[] = ['green', 'orange', 'blue']

function Steps() {
  return (
    <div className="rounded-[24px] border border-line p-7">
      <h2 className="pill-label bg-yellow font-sans text-xs text-ink">SETELAH KAMU KIRIM</h2>
      <ol className="mt-5 mb-0 flex list-none flex-col gap-5 p-0">
        {daftarSteps.map((s, i) => (
          <li key={s.title} className="flex gap-3.5">
            <span
              aria-hidden="true"
              className={cn(
                'caps flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full text-[13px]',
                stepColors[i % stepColors.length],
              )}
            >
              {i + 1}
            </span>
            <span>
              <span className="block font-semibold">{s.title}</span>
              <span className="mt-1 block text-sm leading-normal text-body">{s.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function DaftarPage() {
  return (
    <>
      <PageBanner
        title="Pendaftaran kelas percobaan"
        description="Isi formulir ini, lalu pesanmu terbuka di WhatsApp admin. Tidak ada biaya dan tidak ada kewajiban daftar setelah kelas percobaan."
        crumb="Pendaftaran"
        image={{ src: '/images/banner/banner-daftar.webp', alt: 'admin Asah menyambut siswa di meja depan kantor pusat' }}
        tone="blue"
        starClass="text-orange"
      />
      <section className="pt-12 pb-16 md:pt-16 md:pb-24">
        <div className="wrap">
          <WaForm
            variant="daftar"
            programs={programs.map((p) => ({ value: p.slug, label: p.title, info: programInfo[p.slug] }))}
            branches={branches.map((b) => ({ value: b.id, label: b.name }))}
            kelasOptions={kelasOptions}
            waktuOptions={waktuOptions}
            defaults={daftarDefaults}
            aside={<Steps />}
          />
        </div>
      </section>
      <section aria-label="Jaminan kelas percobaan" className="bg-surface py-16">
        <ul className="wrap m-0 grid list-none gap-4 md:grid-cols-3">
          {daftarGuarantees.map((g, i) => (
            <li key={g.label} {...aos(i)} className="rounded-[20px] bg-white p-6">
              <Pill tone={guaranteeSeq[i % guaranteeSeq.length]} className="text-xs">
                {g.label}
              </Pill>
              <p className="mt-2.5 mb-0 text-[17px] font-semibold">{g.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
