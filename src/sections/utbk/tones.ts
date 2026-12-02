import type { SubjectTone } from '@/content/programDetail'

/** Warna titik/bar per kelompok subtes (mockup: biru, kuning tua, gelap). */
export const toneBg: Record<SubjectTone, string> = {
  mat: 'bg-primary',
  lit: 'bg-[#E5B800]',
  nal: 'bg-ink',
}
