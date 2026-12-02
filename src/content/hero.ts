import type { Img } from './types'

export const hero = {
  eyebrow: 'Bimbel di Semarang sejak 2014',
  /** Judul dibagi tiga: kata di tengah diberi stabilo kuning miring. */
  title: { before: 'Belajar jadi', highlight: 'lebih seru', after: ', kampus pilihan makin dekat.' },
  lead: 'Asah adalah bimbingan belajar untuk SMP, SMA, dan persiapan UTBK. Kelasnya kecil, tutornya tetap, dan ada di tiga cabang Kota Semarang.',
  primary: { label: 'Coba Kelas Gratis', href: '/daftar' },
  secondary: { label: 'Kenali Asah', href: '/tentang' },
  /** Kartu kecil yang melayang di atas foto. */
  badges: { size: { title: 'Maks. 12 siswa', text: 'di setiap kelas' }, tryout: 'Tryout tiap bulan' },
  /** Detik per slide. */
  interval: 5,
  slides: [
    { src: '/images/hero/hero-kelas.webp', alt: 'Suasana kelas Asah, tutor menjelaskan di papan tulis kepada siswa SMA' },
    { src: '/images/hero/hero-diskusi.webp', alt: 'Tutor berdiskusi dengan tiga siswa SMA di meja bundar' },
    { src: '/images/hero/hero-tryout.webp', alt: 'Siswa mengerjakan tryout bersama di ruang besar' },
    { src: '/images/hero/hero-tim.webp', alt: 'Tim tutor dan staf Asah di depan kantor pusat' },
  ] satisfies Img[],
}
