import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type Tone = 'yellow' | 'orange' | 'green' | 'blue' | 'purple' | 'ink' | 'white'

/** Kelas latar + teks per warna aksen. Teks gelap di aksen terang, putih di aksen gelap. */
export const toneClass: Record<Tone, string> = {
  yellow: 'bg-yellow text-ink',
  orange: 'bg-orange text-ink',
  green: 'bg-green text-ink',
  blue: 'bg-primary text-white',
  purple: 'bg-purple text-white',
  ink: 'bg-ink text-white',
  white: 'bg-white text-ink',
}

type Props = {
  tone?: Tone
  children: ReactNode
  className?: string
  as?: 'p' | 'span'
}

/** Label pill berwarna di atas judul section. */
export function Pill({ tone = 'yellow', children, className, as: Tag = 'p' }: Props) {
  return <Tag className={cn('pill-label', toneClass[tone], className)}>{children}</Tag>
}

/** Urutan warna aksen untuk daftar berulang (kartu fakta, nomor misi, nilai). */
export const accentSeq: Tone[] = ['yellow', 'orange', 'green', 'purple', 'blue']

/** Kelas warna untuk item ke-i dalam daftar berulang. */
export function accentAt(i: number, seq: Tone[] = accentSeq): string {
  return toneClass[seq[i % seq.length]]
}
