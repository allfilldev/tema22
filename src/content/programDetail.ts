import { formatRupiahShort } from '@/lib/format'
import { utbkFaqs } from './faqs'
import { registrationFee } from './pricing'
import type { Faq, Img, ProgramSlug } from './types'

/** Warna subtes di jadwal dan porsi materi. */
export type SubjectTone = 'mat' | 'lit' | 'nal'

type ScheduleCell =
  | { kind: 'subject'; tone: SubjectTone; label: string }
  | { kind: 'event'; label: string; sub: string; highlight?: boolean }

export type ProgramDetail = {
  slug: ProgramSlug
  banner: { title: string; description: string; image: Img }
  summary: {
    eyebrow: string
    title: string
    chips: string[]
    image: Img
  }
  priceCard: {
    offline: number
    online: number
    features: string[]
    note: string
    askMessage: string
  }
  schedule: {
    title: string
    legend: { tone: SubjectTone; label: string }[]
    days: string[]
    sessions: { name: string; time: string; cells: ScheduleCell[] }[]
    note: string
  }
  portion: {
    title: string
    text: string
    /** Jumlah sesi per bulan per subtes. Bar terpanjang = nilai terbesar. */
    items: { label: string; sessions: number; tone: SubjectTone }[]
  }
  roadmap: { title: string; steps: { week: string; title: string; text: string }[] }
  tryouts: {
    title: string
    text: string
    items: { day: string; month: string; title: string; when: string }[]
  }
  /** Nama tutor dari `tutors.ts`. */
  tutorNames: string[]
  quote: { meta: string; text: string }
  faqs: Faq[]
  cta: { lead: string; highlight: string; text: string }
}

export const programDetails: ProgramDetail[] = [
  {
    slug: 'kelas-12-utbk',
    banner: {
      title: 'Kelas 12 + UTBK',
      description: 'Nilai sekolah kelas 12 tetap aman, dan tujuh subtes UTBK SNBT dilatih bergantian sampai hari ujian.',
      image: { src: '/images/banner/banner-utbk.webp', alt: 'kelas UTBK berisi 10 siswa kelas 12, tampak lebar dari pintu kelas' },
    },
    summary: {
      eyebrow: 'Ringkasan program',
      title: 'Satu jadwal untuk nilai sekolah dan UTBK',
      chips: ['5x seminggu', '120 menit per sesi', 'Maks. 12 siswa', 'Tryout 2x sebulan', 'Konseling jurusan'],
      image: {
        src: '/images/program/utbk-kelas.webp',
        alt: 'kelas UTBK berisi 10 siswa kelas 12, tutor menulis soal penalaran di papan tulis putih',
      },
    },
    priceCard: {
      offline: 850000,
      online: 600000,
      features: [
        'Modul 7 subtes dan bank soal',
        'Tryout 2x sebulan dan video pembahasan',
        'Rapor progres tiap 4 minggu',
        'Konseling pilih jurusan dan PTN',
      ],
      note: `Kelas baru mulai tiap awal bulan. Biaya pendaftaran ${formatRupiahShort(registrationFee)} sekali bayar.`,
      askMessage: 'Halo Asah, saya mau tanya Kelas 12 + UTBK',
    },
    schedule: {
      title: 'Pilih satu sesi, ikuti tiap minggu',
      legend: [
        { tone: 'mat', label: 'Matematika' },
        { tone: 'lit', label: 'Literasi' },
        { tone: 'nal', label: 'Penalaran' },
      ],
      days: ['SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB'],
      sessions: [
        {
          name: 'Sesi A',
          time: '15.30 sampai 17.30',
          cells: [
            { kind: 'subject', tone: 'mat', label: 'Penalaran Matematika' },
            { kind: 'subject', tone: 'lit', label: 'Literasi Bahasa Indonesia' },
            { kind: 'subject', tone: 'mat', label: 'Pengetahuan Kuantitatif' },
            { kind: 'subject', tone: 'lit', label: 'Literasi Bahasa Inggris' },
            { kind: 'subject', tone: 'nal', label: 'Penalaran Umum dan PPU' },
            { kind: 'event', label: 'Tryout', sub: '2x sebulan, 08.00', highlight: true },
          ],
        },
        {
          name: 'Sesi B',
          time: '18.30 sampai 20.30',
          cells: [
            { kind: 'subject', tone: 'lit', label: 'Literasi Bahasa Indonesia' },
            { kind: 'subject', tone: 'mat', label: 'Penalaran Matematika' },
            { kind: 'subject', tone: 'lit', label: 'Literasi Bahasa Inggris' },
            { kind: 'subject', tone: 'mat', label: 'Pengetahuan Kuantitatif' },
            { kind: 'subject', tone: 'nal', label: 'Pemahaman Bacaan dan Menulis' },
            { kind: 'event', label: 'Klinik soal', sub: 'Materi sekolah, 10.00' },
          ],
        },
      ],
      note: 'Jadwal contoh untuk cabang Banyumanik. Jadwal tiap cabang bisa berbeda.',
    },
    portion: {
      title: '20 sesi sebulan, dibagi per subtes',
      text: 'Porsinya disesuaikan lagi setelah rapor pertama, mengikuti subtes yang paling perlu dikejar di kelasmu.',
      items: [
        { label: 'Penalaran Matematika', sessions: 4, tone: 'mat' },
        { label: 'Pengetahuan Kuantitatif', sessions: 3, tone: 'mat' },
        { label: 'Literasi Bahasa Indonesia', sessions: 3, tone: 'lit' },
        { label: 'Literasi Bahasa Inggris', sessions: 3, tone: 'lit' },
        { label: 'Penalaran Umum', sessions: 3, tone: 'nal' },
        { label: 'Pengetahuan dan Pemahaman Umum', sessions: 2, tone: 'nal' },
        { label: 'Pemahaman Bacaan dan Menulis', sessions: 2, tone: 'nal' },
      ],
    },
    roadmap: {
      title: 'Yang terjadi setelah kamu daftar',
      steps: [
        { week: 'MINGGU 1', title: 'Tes diagnostik', text: 'Skor awal 7 subtes jadi patokan.' },
        { week: 'MINGGU 2 SAMPAI 3', title: 'Kelas fondasi', text: 'Konsep dasar tiap subtes dan strategi waktu.' },
        { week: 'MINGGU 4', title: 'Rapor pertama', text: 'Skor tryout dibanding tes awal.' },
        { week: 'MINGGU 8', title: 'Konseling jurusan', text: 'Bahas target PTN dari dua rapor.' },
        { week: 'MINGGU 12', title: 'Rencana pilihan PTN', text: 'Daftar pilihan realistis dan cadangan.' },
      ],
    },
    tryouts: {
      title: 'Tryout terdekat',
      text: 'Hasil dan pembahasan keluar H+2, langsung masuk rapor progres.',
      items: [
        { day: '5', month: 'DES', title: 'Tryout SNBT #4', when: 'SABTU · 08.00' },
        { day: '19', month: 'DES', title: 'Tryout SNBT #5', when: 'SABTU · 08.00' },
        { day: '9', month: 'JAN', title: 'Tryout SNBT #6', when: 'SABTU · 08.00' },
        { day: '23', month: 'JAN', title: 'Tryout SNBT #7', when: 'SABTU · 08.00' },
      ],
    },
    tutorNames: ['Dimas Prakoso', 'Nadia Rahmawati', 'Sekar Ayuningtyas'],
    quote: {
      meta: 'RAKA · KELAS 12 · INTENSIF UTBK',
      text: 'Pembahasan tryout paling membantu. Tiap bulan kelihatan subtes mana yang naik dan mana yang harus dikejar.',
    },
    faqs: utbkFaqs,
    cta: { lead: 'Ikut satu kelas UTBK,', highlight: 'gratis.', text: 'Termasuk tes diagnostik 60 menit untuk melihat posisi awalmu.' },
  },
]

export function getProgramDetail(slug: string): ProgramDetail | undefined {
  return programDetails.find((d) => d.slug === slug)
}
