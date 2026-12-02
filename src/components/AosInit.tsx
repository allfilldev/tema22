'use client'

import AOS from 'aos'
import 'aos/dist/aos.css'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Menyalakan AOS sekali per kunjungan. Animasi hanya jalan sekali per elemen,
 * dan dimatikan bila pengunjung memilih `prefers-reduced-motion`.
 * Saat pindah halaman, posisi elemen baru dihitung ulang.
 */
export function AosInit() {
  const pathname = usePathname()

  useEffect(() => {
    AOS.init({
      once: true,
      duration: 650,
      easing: 'ease-out-cubic',
      offset: 60,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    })
  }, [])

  useEffect(() => {
    AOS.refreshHard()
  }, [pathname])

  return null
}
