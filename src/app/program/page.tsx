import type { Metadata } from 'next'
import { CtaBand } from '@/components/CtaBand'
import { PageBanner } from '@/components/PageBanner'
import { pricingFaqs } from '@/content/faqs'
import { daftarHref, programs } from '@/content/programs'
import { Included } from '@/sections/program/Included'
import { JumpNav } from '@/sections/program/JumpNav'
import { PricingTable } from '@/sections/program/PricingTable'
import { ProgramBlock } from '@/sections/program/ProgramBlock'
import { FaqSection } from '@/sections/shared/FaqSection'

export const metadata: Metadata = {
  title: 'Program dan Biaya',
  description: 'Program SMP Kelas 9, SMA Kelas 10 sampai 11, Kelas 12 + UTBK, dan Gap Year di Asah, lengkap dengan perbandingan biaya.',
}

export default function ProgramPage() {
  return (
    <>
      <PageBanner
        title="Program belajar Asah"
        description="Empat program untuk SMP, SMA, dan alumni. Semua kelas maksimal 12 siswa, diajar tutor tetap, dan dievaluasi lewat rapor progres tiap 4 minggu."
        crumb="Program"
        image={{ src: '/images/banner/banner-program.webp', alt: 'siswa SMA belajar di kelas Asah, tampak samping, cahaya jendela' }}
        tone="orange"
        starClass="text-primary"
      />
      <JumpNav />
      {programs.map((p, i) => (
        <ProgramBlock key={p.slug} program={p} reverse={i % 2 === 1} />
      ))}
      <PricingTable />
      <Included />
      <FaqSection eyebrow="FAQ BIAYA" tone="yellow" title="Soal pembayaran" items={pricingFaqs} className="pb-16 md:pb-24" />
      <CtaBand
        lead="Masih ragu pilih paket? Coba dulu,"
        highlight="gratis."
        text="Tes diagnostik 60 menit membantu kami menyarankan paket yang pas."
        href={daftarHref()}
      />
    </>
  )
}
