import type { NewsItem } from './types'

/** Kartu Kabar di Beranda. Statis, tanpa halaman detail. */
export const news: NewsItem[] = [
  {
    category: 'Kegiatan',
    date: '12 November 2026',
    title: 'Tryout bersama kelas 12 di cabang Tembalang',
    excerpt: 'Siswa dari tiga cabang mengerjakan tryout dengan format SNBT terbaru.',
    image: { src: '/images/galeri/galeri-tryout.webp', alt: 'siswa kelas 12 mengerjakan tryout bersama di aula' },
  },
  {
    category: 'Program',
    date: '28 Oktober 2026',
    title: 'Pendaftaran kelas Gap Year 2027 dibuka',
    excerpt: 'Kelas pagi dimulai Januari dengan kuota terbatas per cabang.',
    image: { src: '/images/kabar/kabar-gapyear.webp', alt: 'meja pendaftaran dengan brosur polos dan admin melayani siswa' },
  },
  {
    category: 'Lembaga',
    date: '4 Agustus 2025',
    title: 'Asah membuka cabang ketiga di Simpang Lima',
    excerpt: 'Cabang baru melayani siswa SMP dan SMA di Semarang Tengah.',
    image: { src: '/images/kabar/kabar-cabang.webp', alt: 'tampak depan cabang baru dengan pintu kaca terbuka' },
  },
]
