import type { ProgramSlug } from './types'

/** Paket di tabel biaya halaman Program. Harga rupiah, kelas tatap muka. */
export type Plan = {
  id: 'reguler' | 'intensif' | 'privat'
  audience: string
  name: string
  price: number
  unit: string
  /** Kolom yang disorot (latar biru muda). */
  featured: boolean
  cta: string
  /** Program yang terpilih di /daftar saat tombol paket diklik. */
  program?: ProgramSlug
}

export const plans: Plan[] = [
  { id: 'reguler', audience: 'SMP · SMA 10 SAMPAI 11', name: 'Reguler', price: 450000, unit: 'per bulan', featured: false, cta: 'Pilih Reguler' },
  { id: 'intensif', audience: 'KELAS 12 · GAP YEAR', name: 'Intensif UTBK', price: 850000, unit: 'per bulan', featured: true, cta: 'Pilih Intensif', program: 'kelas-12-utbk' },
  { id: 'privat', audience: 'SEMUA JENJANG', name: 'Privat', price: 150000, unit: 'per sesi', featured: false, cta: 'Pilih Privat' },
]

/** Baris tabel biaya. Urutan nilai mengikuti `plans`. `null` berarti tidak termasuk. */
export const pricingRows: { label: string; values: (string | null)[] }[] = [
  { label: 'Pertemuan', values: ['2 sampai 3x seminggu', '5x seminggu', 'Bebas, min. 4 sesi'] },
  { label: 'Siswa per kelas', values: ['Maks. 12', 'Maks. 12', '1 siswa'] },
  { label: 'Tryout', values: ['1x sebulan', '2x sebulan', 'Sesuai permintaan'] },
  { label: 'Rapor progres', values: ['Tiap 4 minggu', 'Tiap 4 minggu', 'Tiap sesi'] },
  { label: 'Klinik soal harian', values: ['Termasuk', 'Termasuk', null] },
  { label: 'Konseling pilih jurusan', values: [null, 'Termasuk', null] },
  { label: 'Video pembahasan', values: ['Termasuk', 'Termasuk', 'Termasuk'] },
]

/** Harga kelas online terendah, untuk catatan di bawah tabel. */
export const onlinePriceFrom = 300000

export const registrationFee = 100000

export type IncludedIcon = 'book' | 'clipboard' | 'chart' | 'chat' | 'video' | 'pin'

export const included: { icon: IncludedIcon; title: string; text: string }[] = [
  { icon: 'book', title: 'Modul cetak per subtes', text: 'Diperbarui tiap tahun ajaran.' },
  { icon: 'clipboard', title: 'Tryout dan pembahasan', text: 'Tertulis dan video untuk setiap soal.' },
  { icon: 'chart', title: 'Rapor progres', text: 'Skor per subtes dan catatan tutor.' },
  { icon: 'chat', title: 'Grup diskusi kelas', text: 'Tanya soal ke tutor dan teman sekelas.' },
  { icon: 'video', title: 'Rekaman kelas', text: 'Bisa diputar ulang selama paket aktif.' },
  { icon: 'pin', title: 'Pindah cabang', text: 'Ikut kelas pengganti di cabang lain.' },
]
