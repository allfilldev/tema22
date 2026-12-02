import type { Img } from './types'

/** Fasilitas di Beranda. Item pertama tampil besar (2x2). */
export const facilities: (Img & { label: string })[] = [
  { label: 'Ruang kelas', src: '/images/fasilitas/fasilitas-kelas.webp', alt: 'ruang kelas terang berisi 12 kursi, meja putih, papan tulis putih' },
  { label: 'Klinik soal', src: '/images/fasilitas/fasilitas-klinik.webp', alt: 'tutor membahas soal dengan dua siswa' },
  { label: 'Belajar mandiri', src: '/images/fasilitas/fasilitas-mandiri.webp', alt: 'meja panjang dengan siswa belajar sendiri' },
  { label: 'Ruang tryout', src: '/images/fasilitas/fasilitas-tryout.webp', alt: 'ruang tryout berisi 40 kursi berjajar' },
  { label: 'Ruang konseling', src: '/images/fasilitas/fasilitas-konseling.webp', alt: 'ruang konseling kecil, dua kursi dan meja' },
]

/** Galeri kegiatan di Tentang. Item pertama foto potret. */
export const gallery: (Img & { label: string })[] = [
  { label: 'Pelepasan kelas 12', src: '/images/galeri/galeri-pelepasan.webp', alt: 'acara pelepasan siswa kelas 12 di aula, siswa duduk berbaris' },
  { label: 'Tryout bersama', src: '/images/galeri/galeri-tryout.webp', alt: 'siswa mengerjakan tryout di ruang besar' },
  { label: 'Konseling jurusan', src: '/images/galeri/galeri-konseling.webp', alt: 'konselor berbicara dengan satu siswa di meja kecil' },
  { label: 'Pelatihan tutor', src: '/images/galeri/galeri-pelatihan.webp', alt: 'pelatihan internal tutor di ruang rapat' },
  { label: 'Suasana kelas', src: '/images/galeri/galeri-kelas.webp', alt: 'tutor mengajar kelas kecil, siswa mengangkat tangan' },
]

export const historyImage: Img = {
  src: '/images/galeri/sejarah-2014.webp',
  alt: 'dokumentasi lama ruang kelas pertama Asah, papan tulis dan 8 kursi',
}
