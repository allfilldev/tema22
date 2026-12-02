import type { Person } from './types'

/** Lima pimpinan. Tiga pertama tampil di Beranda, semuanya di Tentang. */
export const team: Person[] = [
  {
    name: 'Hendra Wibisono',
    role: 'Pendiri dan Direktur',
    bio: 'Mengajar matematika lebih dari 15 tahun sebelum mendirikan Asah.',
    image: { src: '/images/tim/tim-hendra.webp', alt: 'pria 40-an, kemeja biru tua, latar abu polos' },
  },
  {
    name: 'Ratna Kusumawati',
    role: 'Kepala Akademik',
    bio: 'Menyusun kurikulum kelas dan mengawasi kualitas tutor.',
    image: { src: '/images/tim/tim-ratna.webp', alt: 'wanita 30-an berhijab abu, blazer hitam, latar abu polos' },
  },
  {
    name: 'Andi Setiawan',
    role: 'Koordinator Konseling',
    bio: 'Mendampingi siswa menyusun pilihan jurusan dan kampus.',
    image: { src: '/images/tim/tim-andi.webp', alt: 'pria 30-an, kemeja putih lengan digulung, latar abu polos' },
  },
  {
    name: 'Dewi Anggraini',
    role: 'Kepala Cabang Tembalang',
    image: { src: '/images/tim/tim-dewi.webp', alt: 'wanita 30-an berhijab navy, latar abu polos' },
  },
  {
    name: 'Bagus Prasetyo',
    role: 'Kepala Cabang Simpang Lima',
    image: { src: '/images/tim/tim-bagus.webp', alt: 'pria 30-an berkacamata, kemeja abu, latar abu polos' },
  },
]
