/** Profil, visi, misi, nilai, sejarah, dan fakta lembaga. */

export const facts = [
  { value: '2014', label: 'Berdiri di Banyumanik' },
  { value: '3', label: 'Cabang di Kota Semarang' },
  { value: '8', label: 'Tutor tetap per bidang' },
  { value: '12', label: 'Siswa maksimal per kelas' },
]

export const founderNote = {
  eyebrow: 'Tentang Asah',
  title: 'Berawal dari dua ruang kelas di Banyumanik',
  paragraphs: [
    'Asah didirikan pada 2014 oleh sekelompok pengajar yang ingin kelas bimbel tetap kecil dan personal. Dari dua ruang kelas di Banyumanik, kini Asah punya tiga cabang dan delapan tutor tetap.',
    'Sejak awal kami memegang satu prinsip: setiap siswa harus tahu posisinya, tahu targetnya, dan tahu langkah berikutnya.',
  ],
  quote: '“Bimbel yang baik bukan yang paling ramai, tapi yang paling kenal siswanya.”',
  name: 'Hendra Wibisono',
  role: 'Pendiri dan Direktur Asah',
  image: {
    src: '/images/tim/pendiri.webp',
    alt: 'pendiri Asah, pria 40-an berkemeja biru tua, berdiri di depan rak buku di ruang guru',
  },
}

export const vision =
  'Menjadi tempat belajar yang membuat siswa Semarang siap memilih dan meraih kampusnya sendiri.'

export const missions = [
  'Menjaga kelas tetap kecil agar setiap siswa terpantau.',
  'Mengajar bersama tutor tetap yang menguasai bidangnya.',
  'Mengukur kemajuan siswa secara rutin dan terbuka.',
]

export const values = [
  { title: 'Jujur soal kemampuan', text: 'Rapor apa adanya, tanpa angka yang dibagus-baguskan.' },
  { title: 'Peduli tiap siswa', text: 'Tutor tahu nama, target, dan kesulitan setiap siswanya.' },
  { title: 'Disiplin waktu', text: 'Kelas mulai dan selesai tepat jadwal, materi selesai sesuai rencana.' },
  { title: 'Terus belajar', text: 'Tutor ikut pelatihan internal setiap semester.' },
]

export type CommitmentIcon = 'users' | 'cap' | 'chart' | 'chat'

export const commitments: { icon: CommitmentIcon; title: string; text: string }[] = [
  { icon: 'users', title: 'Kelas kecil', text: 'Maksimal 12 siswa, supaya tutor kenal setiap siswanya.' },
  { icon: 'cap', title: 'Tutor tetap terseleksi', text: 'Lolos tes materi dan simulasi mengajar sebelum masuk kelas.' },
  { icon: 'chart', title: 'Evaluasi rutin', text: 'Tryout bulanan dan rapor progres tiap 4 minggu.' },
  { icon: 'chat', title: 'Pendampingan jurusan', text: 'Konselor membantu menyusun pilihan kampus yang realistis.' },
]

/** Timeline ringkas di Beranda. */
export const journey = [
  { year: '2014', text: 'Berdiri di Banyumanik dengan dua ruang kelas dan empat tutor.' },
  { year: '2017', text: 'Membuka kelas persiapan masuk PTN untuk kelas 12.' },
  { year: '2019', text: 'Cabang kedua dibuka di Tembalang.' },
  { year: '2021', text: 'Kelas online dimulai dengan ukuran kelas yang sama.' },
  { year: '2023', text: 'Materi kelas disusun ulang mengikuti format SNBT.' },
  { year: '2025', text: 'Cabang ketiga dibuka di Simpang Lima.' },
]

/** Sejarah lengkap di halaman Tentang. */
export const history = [
  { year: '2014', title: 'Berdiri di Banyumanik', text: 'Dua ruang kelas, empat tutor, dan kelas matematika serta IPA untuk SMP dan SMA.' },
  { year: '2017', title: 'Kelas persiapan masuk PTN', text: 'Program khusus kelas 12 dimulai, lengkap dengan tryout bulanan dan pembahasan.' },
  { year: '2019', title: 'Cabang Tembalang', text: 'Cabang kedua dibuka dekat kawasan kampus, dengan ruang tryout 40 kursi.' },
  { year: '2021', title: 'Kelas online', text: 'Kelas lewat video call dibuka dengan ukuran kelas yang sama, maksimal 12 siswa.' },
  { year: '2023', title: 'Kurikulum mengikuti SNBT', text: 'Materi kelas 12 dan Gap Year disusun ulang per subtes, ditambah rapor progres tiap 4 minggu.' },
  { year: '2025', title: 'Cabang Simpang Lima', text: 'Cabang ketiga melayani siswa SMP dan SMA di Semarang Tengah.' },
]

export const profile = {
  eyebrow: 'Profil lembaga',
  lead: 'Kami percaya siswa belajar paling baik ketika gurunya kenal dia, kelasnya tidak terlalu ramai, dan kemajuannya diukur dengan jujur.',
  paragraphs: [
    'Asah Bimbingan Belajar berdiri pada 2014 di Banyumanik, Semarang. Awalnya hanya dua ruang kelas dan empat tutor yang mengajar matematika dan IPA untuk siswa SMP dan SMA di sekitar Banyumanik.',
    'Sepuluh tahun lebih kemudian, Asah mengajar di tiga cabang dengan delapan tutor tetap, membuka kelas persiapan UTBK dan Gap Year, serta kelas online untuk siswa yang belajar dari rumah. Ukuran kelas tetap sama seperti hari pertama: maksimal 12 siswa.',
  ],
  image: {
    src: '/images/cabang/cabang-banyumanik.webp',
    alt: 'gedung kantor pusat Asah di Banyumanik, ruko dua lantai dengan kaca bersih, siang hari',
  },
  identity: [
    { label: 'Nama lembaga', value: 'Asah Bimbingan Belajar' },
    { label: 'Berdiri', value: '2014, Banyumanik' },
    { label: 'Jenjang', value: 'SMP, SMA, alumni' },
    { label: 'Kantor pusat', value: 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang' },
    { label: 'Izin operasional', value: '[Nomor izin operasional]' },
  ],
}
