import { site } from './site'
import type { Branch } from './types'

export const branches: Branch[] = [
  {
    id: 'banyumanik',
    name: 'Banyumanik',
    code: 'A',
    isHeadOffice: true,
    address: 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang',
    addressShort: 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik',
    facilities: ['5 ruang kelas', 'Ruang klinik soal', 'Area belajar mandiri', 'Parkir motor'],
    programs: ['smp-kelas-9', 'sma-kelas-10-11', 'kelas-12-utbk', 'gap-year'],
    image: {
      src: '/images/cabang/cabang-banyumanik.webp',
      alt: 'tampak depan ruko bimbel dua lantai dengan kaca bersih dan papan nama polos, siang hari',
    },
    imageCardAlt: 'tampak depan ruko dua lantai, kaca bersih',
    mapsUrl: site.contact.mapsUrl,
  },
  {
    id: 'tembalang',
    name: 'Tembalang',
    code: 'B',
    isHeadOffice: false,
    address: 'Area kampus Tembalang, Semarang',
    addressShort: 'Area kampus Tembalang, Semarang',
    facilities: ['4 ruang kelas', 'Ruang tryout 40 kursi', 'Parkir motor'],
    programs: ['sma-kelas-10-11', 'kelas-12-utbk', 'gap-year'],
    image: {
      src: '/images/cabang/cabang-tembalang.webp',
      alt: 'ruang kelas terang dengan 12 kursi, meja putih, dan papan tulis putih kosong',
    },
    imageCardAlt: 'ruang kelas terang dengan meja putih',
    mapsUrl: site.contact.mapsUrl,
  },
  {
    id: 'simpang-lima',
    name: 'Simpang Lima',
    code: 'C',
    isHeadOffice: false,
    address: 'Area Simpang Lima, Semarang Tengah',
    addressShort: 'Area Simpang Lima, Semarang Tengah',
    facilities: ['3 ruang kelas', 'Ruang klinik soal', 'Dekat halte BRT'],
    programs: ['smp-kelas-9', 'sma-kelas-10-11', 'kelas-12-utbk'],
    image: {
      src: '/images/cabang/cabang-simpanglima.webp',
      alt: 'area tunggu dengan bangku kayu, rak buku soal, dan jendela besar',
    },
    imageCardAlt: 'area tunggu dengan bangku kayu dan rak buku',
    mapsUrl: site.contact.mapsUrl,
  },
]
