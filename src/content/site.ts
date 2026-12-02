/**
 * Identitas, kontak, dan menu. Ganti blok ini untuk rebrand.
 * Kontak memakai data asli All Fill Dev (Asah adalah brand fiktif).
 * TODO sebelum deploy: isi nomor tema (temaN), lihat README bagian Deploy.
 */
export const site = {
  name: 'Asah',
  fullName: 'Asah Bimbingan Belajar',
  url: 'https://temaN.allfilldev.com',
  description:
    'Asah adalah lembaga bimbingan belajar SMP, SMA, dan persiapan UTBK di Semarang dengan kelas kecil dan tutor tetap di tiga cabang.',
  footerDescription:
    'Lembaga bimbingan belajar SMP, SMA, dan persiapan UTBK di Semarang sejak 2014. Tiga cabang, satu standar kelas.',
  copyright: '© 2026 Asah Bimbingan Belajar. Semua hak dilindungi.',
  contact: {
    whatsapp: '62895326422692',
    whatsappDisplay: '+62 895-3264-22692',
    email: 'info@allfilldev.com',
    address: 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang',
    hours: 'Senin sampai Sabtu, 07.00 sampai 22.00 WIB',
    mapsUrl: 'https://maps.app.goo.gl/rhZBkKp7CNydwZQh7',
    mapsEmbed: 'https://www.google.com/maps?q=Pd.+Bukit+Agung+Sumurboto+Banyumanik+Semarang&output=embed',
    instagram: '@allfilldev',
    instagramUrl: 'https://www.instagram.com/allfilldev',
  },
  /** Penyedia tema, untuk ShowcaseCTA. */
  studio: {
    name: 'All Fill Dev',
    url: 'https://allfilldev.com',
    whatsapp: '62895326422692',
    /** Pesan standar All Fill Dev, sama dengan tema showcase lain. */
    message: 'Halo All Fill Dev, saya sudah melihat katalog tema dan ingin konsultasi memilih tema yang cocok untuk usaha saya.',
  },
} as const

export type NavItem = { label: string; href: string }

export const nav: NavItem[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang Kami', href: '/tentang' },
  { label: 'Program', href: '/program' },
  { label: 'Pengajar', href: '/pengajar' },
  { label: 'Cabang & Kontak', href: '/cabang' },
]

export const navCta: NavItem = { label: 'Daftar Sekarang', href: '/daftar' }

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: 'LEMBAGA',
    items: [
      { label: 'Tentang Kami', href: '/tentang' },
      { label: 'Pengajar', href: '/pengajar' },
      { label: 'Cabang', href: '/cabang' },
      { label: 'Karier Tutor', href: '/pengajar#karier' },
    ],
  },
  {
    title: 'PROGRAM',
    items: [
      { label: 'SMP Kelas 9', href: '/program#smp-kelas-9' },
      { label: 'SMA Kelas 10 sampai 11', href: '/program#sma-kelas-10-11' },
      { label: 'Kelas 12 + UTBK', href: '/program/kelas-12-utbk' },
      { label: 'Gap Year', href: '/program#gap-year' },
      { label: 'Pendaftaran', href: '/daftar' },
    ],
  },
]
