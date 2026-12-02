/** Tipe inti konten Asah. Semua teks situs tinggal di folder `src/content`. */

export type Img = { src: string; alt: string }

export type ProgramSlug = 'smp-kelas-9' | 'sma-kelas-10-11' | 'kelas-12-utbk' | 'gap-year'

export type Program = {
  slug: ProgramSlug
  /** Label kecil di kartu Beranda: SMP, SMA, KELAS 12, ALUMNI. */
  label: string
  /** Label kecil di halaman Program (bisa beda, misal FOKUS SNBT). */
  programLabel: string
  title: string
  /** Satu kalimat untuk kartu Beranda. */
  summary: string
  /** Paragraf panjang di halaman Program. */
  description: string
  facts: { label: string; value: string }[]
  /** Rupiah per bulan, kelas tatap muka. */
  priceFrom: number
  /** Teks tombol coba kelas di halaman Program. */
  trialLabel: string
  image: Img
  /** Foto versi halaman Program (alt lebih panjang). */
  imageDetail: Img
  /** true hanya untuk kelas-12-utbk. */
  hasDetail: boolean
}

export type BranchName = 'Banyumanik' | 'Tembalang' | 'Simpang Lima'

export type Tutor = {
  name: string
  subjects: string
  category: 'mat' | 'lit' | 'ipa'
  since: number
  branch: BranchName
  note: string
  image: Img
}

export type Branch = {
  id: 'banyumanik' | 'tembalang' | 'simpang-lima'
  name: BranchName
  /** Kode cabang di peta dan label: A, B, C. */
  code: 'A' | 'B' | 'C'
  isHeadOffice: boolean
  address: string
  /** Alamat versi kartu Beranda (lebih pendek). */
  addressShort: string
  facilities: string[]
  programs: ProgramSlug[]
  image: Img
  /** Alt pendek untuk kartu Beranda. */
  imageCardAlt: string
  mapsUrl: string
}

export type Person = {
  name: string
  role: string
  bio?: string
  image: Img
}

export type Testimonial = {
  quote: string
  name: string
  meta: string
  image: Img
}

export type NewsItem = {
  category: string
  date: string
  title: string
  excerpt: string
  image: Img
}

export type Faq = { q: string; a: string }
