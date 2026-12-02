import type { Metadata } from 'next'
import { PageBanner } from '@/components/PageBanner'
import { CareerPartner } from '@/sections/tentang/CareerPartner'
import { Gallery } from '@/sections/tentang/Gallery'
import { History } from '@/sections/tentang/History'
import { Profile } from '@/sections/tentang/Profile'
import { Structure } from '@/sections/tentang/Structure'
import { VisionValues } from '@/sections/tentang/VisionValues'

export const metadata: Metadata = {
  title: 'Tentang Kami',
  description: 'Profil, visi misi, sejarah sejak 2014, dan tim pimpinan Asah Bimbingan Belajar di Semarang.',
}

export default function TentangPage() {
  return (
    <>
      <PageBanner
        title="Tentang Asah"
        description="Lembaga bimbingan belajar di Semarang yang mendampingi siswa SMP, SMA, dan alumni sejak 2014."
        crumb="Tentang Kami"
        image={{ src: '/images/banner/banner-tentang.webp', alt: 'tim tutor dan staf Asah berfoto bersama di depan kantor pusat' }}
        tone="purple"
        starClass="text-green"
      />
      <Profile />
      <VisionValues />
      <History />
      <Structure />
      <Gallery />
      <CareerPartner />
    </>
  )
}
