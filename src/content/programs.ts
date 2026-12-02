import type { Program, ProgramSlug } from './types'

export const programs: Program[] = [
  {
    slug: 'smp-kelas-9',
    label: 'SMP',
    programLabel: 'SMP',
    title: 'SMP Kelas 9',
    summary: 'Persiapan TKA SMP dan seleksi masuk SMA negeri.',
    description:
      'Persiapan TKA SMP dan seleksi masuk SMA negeri pilihan. Materi sekolah tetap dikejar supaya nilai rapor aman.',
    facts: [
      { label: 'JADWAL', value: '2x seminggu, sore' },
      { label: 'DURASI', value: '90 menit per sesi' },
      { label: 'MAPEL', value: 'MTK, IPA, B. Indo, B. Inggris' },
      { label: 'TRYOUT', value: 'TKA SMP tiap bulan' },
    ],
    priceFrom: 450000,
    trialLabel: 'Coba kelas SMP',
    image: { src: '/images/program/program-smp.webp', alt: 'siswa SMP putih biru mengerjakan latihan soal' },
    imageDetail: {
      src: '/images/program/program-smp.webp',
      alt: 'siswa SMP berseragam putih biru mengerjakan latihan soal di meja kelas, tutor mengamati',
    },
    hasDetail: false,
  },
  {
    slug: 'sma-kelas-10-11',
    label: 'SMA',
    programLabel: 'SMA',
    title: 'SMA Kelas 10 sampai 11',
    summary: 'Pendampingan materi sekolah dan nilai rapor untuk SNBP.',
    description:
      'Kuasai materi sekolah dan jaga nilai rapor untuk jalur SNBP. Mulai kenalan dengan soal penalaran sejak kelas 11.',
    facts: [
      { label: 'JADWAL', value: '3x seminggu, sore' },
      { label: 'DURASI', value: '90 menit per sesi' },
      { label: 'KURIKULUM', value: 'Kurikulum Merdeka' },
      { label: 'BONUS', value: 'Klinik PR setiap hari' },
    ],
    priceFrom: 450000,
    trialLabel: 'Coba kelas SMA',
    image: { src: '/images/program/program-sma.webp', alt: 'siswa SMA putih abu berdiskusi dengan tutor' },
    imageDetail: {
      src: '/images/program/program-sma.webp',
      alt: 'tiga siswa SMA berseragam putih abu berdiskusi dengan tutor di meja bundar',
    },
    hasDetail: false,
  },
  {
    slug: 'kelas-12-utbk',
    label: 'KELAS 12',
    programLabel: 'FOKUS SNBT',
    title: 'Kelas 12 + UTBK',
    summary: 'Materi sekolah dan persiapan penuh UTBK SNBT.',
    description:
      'Materi sekolah dan persiapan penuh UTBK SNBT dalam satu jadwal. Tujuh subtes dilatih bergantian, tryout dua kali sebulan.',
    facts: [
      { label: 'JADWAL', value: '5x seminggu' },
      { label: 'DURASI', value: '120 menit per sesi' },
      { label: 'TRYOUT', value: '2x sebulan' },
      { label: 'KONSELING', value: 'Pilih jurusan dan PTN' },
    ],
    priceFrom: 850000,
    trialLabel: 'Coba kelas gratis',
    image: { src: '/images/program/program-utbk.webp', alt: 'siswi kelas 12 fokus mengerjakan tryout' },
    imageDetail: {
      src: '/images/program/program-utbk.webp',
      alt: 'siswi kelas 12 mengerjakan tryout dengan lembar jawaban, wajah fokus, cahaya samping',
    },
    hasDetail: true,
  },
  {
    slug: 'gap-year',
    label: 'ALUMNI',
    programLabel: 'ALUMNI',
    title: 'Gap Year',
    summary: 'Kelas pagi intensif untuk mengejar SNBT berikutnya.',
    description:
      'Kelas pagi intensif untuk alumni yang mengejar SNBT berikutnya. Jadwalnya seperti sekolah, fokusnya hanya UTBK.',
    facts: [
      { label: 'JADWAL', value: 'Senin sampai Jumat, pagi' },
      { label: 'DURASI', value: '180 menit per hari' },
      { label: 'TRYOUT', value: 'Tiap pekan' },
      { label: 'PENDAMPINGAN', value: 'Strategi pilihan PTN' },
    ],
    priceFrom: 850000,
    trialLabel: 'Coba kelas Gap Year',
    image: { src: '/images/program/program-gapyear.webp', alt: 'alumni belajar pagi dengan buku soal, pakaian kasual polos' },
    imageDetail: {
      src: '/images/program/program-gapyear.webp',
      alt: 'alumni SMA berpakaian kasual polos belajar pagi di ruang kelas, laptop dan buku soal',
    },
    hasDetail: false,
  },
]

export function getProgram(slug: string): Program | undefined {
  return programs.find((p) => p.slug === slug)
}

/** Link "Selengkapnya": halaman detail bila ada, selain itu anchor di /program. */
export function programHref(p: Program): string {
  return p.hasDetail ? `/program/${p.slug}` : `/program#${p.slug}`
}

/** Link CTA ke formulir dengan program terpilih. */
export function daftarHref(slug?: ProgramSlug): string {
  return slug ? `/daftar?program=${slug}` : '/daftar'
}
