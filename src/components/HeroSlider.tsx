'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { Img } from '@/content/types'
import { cn } from '@/lib/cn'

type Props = {
  slides: Img[]
  /** Detik per slide. */
  interval: number
  sizes: string
}

/**
 * Isi bingkai foto hero (judul dan CTA dirender di server oleh Hero). Foto crossfade 1,2 detik, ganti otomatis tiap `interval` detik.
 * Slide pertama `priority`; slide lain baru dirender setelah halaman selesai dimuat.
 * Bila `prefers-reduced-motion`, aturan global mematikan transisi sehingga foto berganti tanpa fade.
 */
export function HeroSlider({ slides, interval, sizes }: Props) {
  const [index, setIndex] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (document.readyState === 'complete') {
      setReady(true)
      return
    }
    const onLoad = () => setReady(true)
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])

  useEffect(() => {
    if (!ready || slides.length < 2) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), interval * 1000)
    return () => window.clearInterval(id)
  }, [ready, interval, slides.length])

  return (
    <>
      {slides.map((s, k) =>
        k === 0 || ready ? (
          <Image
            key={s.src}
            src={s.src}
            alt={s.alt}
            fill
            sizes={sizes}
            priority={k === 0}
            fetchPriority={k === 0 ? 'high' : 'low'}
            aria-hidden={k !== index}
            className={cn(
              'object-cover transition-opacity duration-[1200ms] ease-in-out',
              k === index ? 'opacity-100' : 'opacity-0',
            )}
          />
        ) : null,
      )}
    </>
  )
}
