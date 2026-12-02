import { site } from '@/content/site'

/** Link wa.me dengan pesan terisi. Default ke nomor admin (All Fill Dev). */
export function buildWaUrl(text?: string, phone: string = site.contact.whatsapp): string {
  return text ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}` : `https://wa.me/${phone}`
}

/** Nomor WA Indonesia: diawali 08 atau 62, total 10 sampai 15 digit. Spasi dan tanda hubung diabaikan. */
export function isValidWaNumber(raw: string): boolean {
  const digits = raw.replace(/[\s-]/g, '').replace(/^\+/, '')
  return /^(08|62)\d{8,13}$/.test(digits)
}

/** Pesan pendek untuk tombol cepat. */
export const waMessages = {
  admin: 'Halo Asah, saya mau bertanya.',
  branch: (name: string) => `Halo Asah ${name}`,
  career: 'Halo Asah, saya mau melamar sebagai tutor',
  partnership: 'Halo Asah, saya ingin diskusi kerja sama',
}

export type DaftarData = {
  nama: string
  whatsapp: string
  kelas?: string
  sekolah?: string
  program?: string
  mode: 'tatap-muka' | 'online'
  cabang?: string
  waktu?: string
  catatan?: string
}

function lines(rows: [string, string | undefined][]): string {
  return rows
    .filter(([, v]) => v != null && v.trim() !== '')
    .map(([k, v]) => `${k}: ${v!.trim()}`)
    .join('\n')
}

/** Format pesan halaman Daftar sesuai PRD. Kolom kosong tidak ikut ditulis. */
export function buildDaftarMessage(d: DaftarData): string {
  const mode = d.mode === 'online' ? 'Online' : d.cabang ? `Tatap muka, cabang ${d.cabang}` : 'Tatap muka'
  const body = lines([
    ['Nama', d.nama],
    ['WhatsApp', d.whatsapp],
    ['Kelas', d.kelas],
    ['Sekolah', d.sekolah],
    ['Program', d.program],
    ['Mode', mode],
    ['Waktu', d.waktu],
    ['Catatan', d.catatan],
  ])
  return `Halo Asah, saya mau daftar kelas gratis.\n${body}`
}

export type KontakData = { nama: string; whatsapp: string; topik?: string; pesan?: string }

/** Pesan formulir pertanyaan di halaman Cabang. */
export function buildKontakMessage(d: KontakData): string {
  const body = lines([
    ['Nama', d.nama],
    ['WhatsApp', d.whatsapp],
    ['Topik', d.topik],
    ['Pesan', d.pesan],
  ])
  return `Halo Asah, saya mau bertanya.\n${body}`
}
