import type { Testimonial } from './types'

export const testimonials: Testimonial[] = [
  {
    quote: 'Pembahasan tryout paling membantu. Tiap bulan kelihatan subtes mana yang naik dan mana yang harus dikejar.',
    name: 'Raka',
    meta: 'Siswa Kelas 12, cabang Banyumanik',
    image: { src: '/images/testimoni/testi-raka.webp', alt: 'Foto Raka' },
  },
  {
    quote: 'Kelasnya kecil jadi nggak malu nanya. Klinik soal sore hari sering aku pakai buat PR kimia.',
    name: 'Alya',
    meta: 'Siswa Kelas 11, cabang Tembalang',
    image: { src: '/images/testimoni/testi-alya.webp', alt: 'Foto Alya' },
  },
  {
    quote: 'Jadwal Gap Year padat tapi jelas. Konselornya bantu aku menyusun pilihan jurusan yang realistis.',
    name: 'Bima',
    meta: 'Alumni Gap Year 2025',
    image: { src: '/images/testimoni/testi-bima.webp', alt: 'Foto Bima' },
  },
]
