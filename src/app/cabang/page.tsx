import type { Metadata } from 'next'
import { PageBanner } from '@/components/PageBanner'
import { BranchBlocks } from '@/sections/cabang/BranchBlocks'
import { ContactSection } from '@/sections/cabang/ContactSection'
import { QuickContact } from '@/sections/cabang/QuickContact'

export const metadata: Metadata = {
  title: 'Cabang & Kontak',
  description: 'Alamat tiga cabang Asah di Banyumanik, Tembalang, dan Simpang Lima, jam buka, dan kontak WhatsApp admin.',
}

export default function CabangPage() {
  return (
    <>
      <PageBanner
        title="Cabang & Kontak"
        description="Ruang kelas maksimal 12 siswa, klinik soal, dan jadwal yang sama di setiap cabang. Kamu bisa ikut kelas pengganti di cabang mana pun."
        crumb="Cabang & Kontak"
        image={{ src: '/images/banner/banner-cabang.webp', alt: 'tampak depan kantor pusat Asah di Banyumanik pada sore hari' }}
        tone="orange"
        starClass="text-white"
      />
      <QuickContact />
      <BranchBlocks />
      <ContactSection />
    </>
  )
}
