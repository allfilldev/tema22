import type { ProgramSlug } from './types'

/** Isi formulir Daftar dan Kontak. */

export const kelasOptions = ['Kelas 9 SMP', 'Kelas 10 SMA', 'Kelas 11 SMA', 'Kelas 12 SMA', 'Alumni']

export const waktuOptions = ['Hari kerja, sore', 'Hari kerja, malam', 'Sabtu, pagi']

/** Keterangan singkat di bawah nama program pada pilihan program. */
export const programInfo: Record<ProgramSlug, string> = {
  'smp-kelas-9': '2X SEMINGGU · 90 MENIT',
  'sma-kelas-10-11': '3X SEMINGGU · 90 MENIT',
  'kelas-12-utbk': '5X SEMINGGU · 120 MENIT',
  'gap-year': 'SENIN SAMPAI JUMAT · PAGI',
}

/** Nilai awal formulir Daftar bila tidak ada query `?program=`. */
export const daftarDefaults = {
  kelas: 'Kelas 12 SMA',
  program: 'kelas-12-utbk' as ProgramSlug,
  waktu: 'Hari kerja, sore',
}

export const daftarSteps = [
  { title: 'Admin konfirmasi jadwal', text: 'Dibalas di jam buka, biasanya di hari yang sama.' },
  { title: 'Tes diagnostik 60 menit', text: 'Untuk tahu posisi awalmu di tiap mapel atau subtes.' },
  { title: 'Ikut satu kelas', text: 'Bergabung dengan kelas yang levelnya sesuai.' },
  { title: 'Putuskan sendiri', text: 'Kalau cocok, pilih paket. Kalau belum, tidak apa-apa.' },
]

export const daftarGuarantees = [
  { label: 'GRATIS', text: 'Tanpa biaya, tanpa kewajiban daftar' },
  { label: 'KELAS KECIL', text: 'Kelas percobaan juga maksimal 12 siswa' },
  { label: 'FLEKSIBEL', text: 'Bisa tatap muka atau online dari rumah' },
]

export const kontakTopics = ['Program dan jadwal', 'Biaya dan pembayaran', 'Pindah cabang', 'Lainnya']
