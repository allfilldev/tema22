import type { Metadata } from 'next'
import { Branches } from '@/sections/home/Branches'
import { Commitments } from '@/sections/home/Commitments'
import { Facilities } from '@/sections/home/Facilities'
import { Facts } from '@/sections/home/Facts'
import { Founder } from '@/sections/home/Founder'
import { Hero } from '@/sections/home/Hero'
import { HomeCta } from '@/sections/home/HomeCta'
import { Journey } from '@/sections/home/Journey'
import { Leadership } from '@/sections/home/Leadership'
import { News } from '@/sections/home/News'
import { Programs } from '@/sections/home/Programs'
import { VisionMission } from '@/sections/home/VisionMission'
import { Testimonials } from '@/sections/shared/Testimonials'

export const metadata: Metadata = {
  title: { absolute: 'Asah Bimbingan Belajar Semarang | SMP, SMA, dan UTBK' },
  description:
    'Bimbingan belajar SMP, SMA, dan persiapan UTBK di Semarang sejak 2014. Kelas maksimal 12 siswa, tutor tetap, tiga cabang.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Facts />
      <Founder />
      <VisionMission />
      <Programs />
      <Commitments />
      <Facilities />
      <Journey />
      <Leadership />
      <News />
      <Testimonials />
      <Branches />
      <HomeCta />
    </>
  )
}
