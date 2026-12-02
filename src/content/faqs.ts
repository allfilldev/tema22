import { formatRupiahShort } from '@/lib/format'
import { registrationFee } from './pricing'
import type { Faq } from './types'

/** FAQ biaya di halaman Program. */
export const pricingFaqs: Faq[] = [
  { q: 'Apakah ada biaya pendaftaran?', a: `Ada, ${formatRupiahShort(registrationFee)} sekali bayar untuk modul awal dan kartu siswa. Kelas percobaan tetap gratis.` },
  { q: 'Bisa bayar per semester?', a: 'Bisa. Pembayaran semester dapat dibagi dua kali.' },
  { q: 'Metode pembayaran apa saja?', a: 'Transfer bank atau QRIS di cabang. Bukti bayar dikirim lewat WhatsApp admin.' },
  { q: 'Kalau berhenti di tengah bulan?', a: 'Paket tetap aktif sampai akhir bulan berjalan. Bulan berikutnya tidak ditagih.' },
]

/** FAQ halaman Kelas 12 + UTBK. */
export const utbkFaqs: Faq[] = [
  { q: 'Bisa masuk di tengah tahun ajaran?', a: 'Bisa. Kelas baru mulai tiap awal bulan, dan tes diagnostik menentukan kelompok yang pas.' },
  { q: 'Materi ujian sekolah juga dibahas?', a: 'Dibahas di klinik soal hari Sabtu dan lewat chat dengan tutor mapel.' },
  { q: 'Bagaimana kalau aku ikut SNBP?', a: 'Konselor bantu membaca peluang dari nilai rapormu. Persiapan SNBT tetap jalan sebagai cadangan.' },
  { q: 'Ada kelas untuk ujian mandiri?', a: 'Ada kelas tambahan ujian mandiri setelah UTBK. Sifatnya opsional dengan biaya terpisah.' },
]
