import type { Branch } from './types'

/**
 * Warna identitas tiap cabang (mockup versi 2): Banyumanik biru, Tembalang oranye, Simpang Lima hijau.
 * Dipakai di kartu Beranda, blok cabang, dan chip peta.
 */
export const branchTone: Record<Branch['id'], { border: string; pill: string }> = {
  banyumanik: { border: 'border-primary', pill: 'bg-primary text-white' },
  tembalang: { border: 'border-orange', pill: 'bg-orange text-ink' },
  'simpang-lima': { border: 'border-green', pill: 'bg-green text-ink' },
}
