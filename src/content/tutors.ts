import type { Tutor } from './types'

export const tutorCategories: { id: 'all' | Tutor['category']; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'mat', label: 'Matematika & Penalaran' },
  { id: 'lit', label: 'Literasi & Bahasa' },
  { id: 'ipa', label: 'IPA' },
]

export const tutors: Tutor[] = [
  {
    name: 'Dimas Prakoso',
    subjects: 'Penalaran Matematika, Pengetahuan Kuantitatif',
    category: 'mat',
    since: 2016,
    branch: 'Banyumanik',
    note: 'Suka membedah soal panjang jadi langkah kecil yang bisa dicek.',
    image: { src: '/images/tutor/tutor-dimas.webp', alt: 'Dimas Prakoso, tutor pria 30-an berkemeja biru muda' },
  },
  {
    name: 'Nadia Rahmawati',
    subjects: 'Literasi Bahasa Indonesia, Pemahaman Bacaan',
    category: 'lit',
    since: 2018,
    branch: 'Tembalang',
    note: 'Melatih membaca cepat tanpa kehilangan inti paragraf.',
    image: { src: '/images/tutor/tutor-nadia.webp', alt: 'Nadia Rahmawati, tutor wanita berhijab dengan blus putih' },
  },
  {
    name: 'Fajar Hidayat',
    subjects: 'Fisika dan Kimia',
    category: 'ipa',
    since: 2019,
    branch: 'Simpang Lima',
    note: 'Pegang kelas SMA 10 sampai 11 dan klinik PR sore.',
    image: { src: '/images/tutor/tutor-fajar.webp', alt: 'Fajar Hidayat, tutor pria 20-an berkaos polo navy' },
  },
  {
    name: 'Sekar Ayuningtyas',
    subjects: 'Literasi Bahasa Inggris',
    category: 'lit',
    since: 2017,
    branch: 'Banyumanik',
    note: 'Fokus ke soal inferensi dan kosakata akademik.',
    image: { src: '/images/tutor/tutor-sekar.webp', alt: 'Sekar Ayuningtyas, tutor wanita berambut sebahu dengan kemeja hitam' },
  },
  {
    name: 'Rizky Maulana',
    subjects: 'Penalaran Umum',
    category: 'mat',
    since: 2020,
    branch: 'Tembalang',
    note: 'Mengajar logika dan pola lewat latihan bertahap.',
    image: { src: '/images/tutor/tutor-rizky.webp', alt: 'Rizky Maulana, tutor pria berkacamata dengan kaos abu' },
  },
  {
    name: 'Intan Permatasari',
    subjects: 'Biologi, IPA SMP',
    category: 'ipa',
    since: 2019,
    branch: 'Banyumanik',
    note: 'Pegang kelas SMP kelas 9 dan persiapan TKA.',
    image: { src: '/images/tutor/tutor-intan.webp', alt: 'Intan Permatasari, tutor wanita berhijab hijau tua dengan blus krem' },
  },
  {
    name: 'Yoga Pratama',
    subjects: 'Matematika SMP dan SMA',
    category: 'mat',
    since: 2018,
    branch: 'Simpang Lima',
    note: 'Mengejar materi sekolah supaya nilai rapor aman.',
    image: { src: '/images/tutor/tutor-yoga.webp', alt: 'Yoga Pratama, tutor pria berambut pendek dengan kemeja putih' },
  },
  {
    name: 'Laras Wulandari',
    subjects: 'Pengetahuan dan Pemahaman Umum',
    category: 'lit',
    since: 2021,
    branch: 'Tembalang',
    note: 'Melatih memahami makna kata dan struktur teks.',
    image: { src: '/images/tutor/tutor-laras.webp', alt: 'Laras Wulandari, tutor wanita berambut dikuncir dengan kemeja biru tua' },
  },
]

export const tutorStats = [
  { value: '8', label: 'Tutor tetap' },
  { value: '3', label: 'Cabang' },
  { value: '4', label: 'Bidang pelajaran' },
]

export const tutorSelection = [
  { title: 'Tes materi', text: 'Mengerjakan soal setara UTBK di bidangnya dengan batas waktu yang sama seperti siswa.' },
  { title: 'Simulasi mengajar', text: 'Mengajar satu sesi di depan tim akademik, dinilai dari kejelasan dan cara menjawab pertanyaan.' },
  { title: 'Evaluasi tiap semester', text: 'Siswa mengisi penilaian anonim. Hasilnya dipakai untuk pembagian kelas berikutnya.' },
]

export const careerRequirements = [
  'S1 atau mahasiswa tingkat akhir',
  'Menguasai minimal satu subtes atau mapel',
  'Bisa mengajar sore atau malam hari',
]

export function getTutors(names: string[]): Tutor[] {
  return names.map((n) => tutors.find((t) => t.name === n)).filter((t): t is Tutor => Boolean(t))
}
