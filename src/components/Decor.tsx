import type { CSSProperties } from 'react'
import { cn } from '@/lib/cn'

/** Bentuk dekoratif dari mockup. Semua `aria-hidden` dan tidak menangkap klik. */

/** Bintang empat sudut. Warna ikut `currentColor`. */
export function Star({ size = 58, className, style }: { size?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={cn('pointer-events-none absolute', className)}
      style={style}
    >
      <path d="M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0Z" fill="currentColor" />
    </svg>
  )
}

/** Garis gelombang. Warna ikut `currentColor`. */
export function Wave({ width = 150, strokeWidth = 9, className }: { width?: number; strokeWidth?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={(width * 40) / 150}
      viewBox="0 0 150 40"
      className={cn('pointer-events-none absolute', className)}
    >
      <path
        d="M6 20c12-16 24-16 36 0s24 16 36 0 24-16 36 0 18 12 26 6"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Lingkaran atau cincin. Atur ukuran, posisi, dan warna lewat className. */
export function Blob({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn('pointer-events-none absolute rounded-full', className)} />
}
