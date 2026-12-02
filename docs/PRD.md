# PRD: Asah, Tema Showcase Bimbel

Dec 2, 2026 · @Alan Ari

## Ringkasan

Asah adalah tema company profile showcase untuk bimbingan belajar, dibangun sebagai website Next.js statis dengan 7 halaman. Sumbernya mockup yang sudah di-acc di [canvas Asah](https://claude.ai/artifact/7vD5ShSbtkKcyQxjRA1B8i) (page asah) dan 48 foto dari [dokumen prompt](https://claude.ai/artifact/Bm7iqZfEdRzr9ckvrThZQM) yang sudah diproses ke webp (asah-assets.zip).

Asah adalah brand fiktif hasil redesign brainacademy.id dan bimbelawali.com. Positioningnya bimbel regional Semarang dengan 3 cabang, jenjang SMP sampai Gap Year, dan target pembaca siswa. Website ini menjadi contoh portofolio All Fill Dev di `temaN.allfilldev.com`.

**Tujuan:**

- Menunjukkan kemampuan All Fill Dev membuat company profile lembaga pendidikan yang terasa nyata, bukan template SaaS.
- Konversi utama: pengunjung mengisi formulir pendaftaran atau menekan CTA, lalu pesannya terbuka di WhatsApp All Fill Dev.
- Halaman cepat dan rapi di HP, karena calon klien sering membukanya dari tautan di Threads atau WhatsApp.

**Bukan tujuan:**

- Tidak ada backend, database, CMS, login, atau pembayaran. Semua konten ada di file TypeScript.
- Tidak ada blog atau halaman detail berita. Kartu Kabar di Beranda tetap berupa kartu statis.
- Tidak menyimpan data formulir. Data hanya dirangkai menjadi pesan WhatsApp di browser pengunjung.

## Ruang lingkup halaman

Tujuh halaman plus halaman 404. Setiap halaman mengikuti artboard dengan nama yang sama di canvas, urutan section tidak diubah.

| Route | Artboard | Section utama | Interaksi |
| --- | --- | --- | --- |
| `/` | Beranda | Hero slider, fakta lembaga, sambutan pendiri, visi misi, program, komitmen, fasilitas, perjalanan, tim pimpinan, kabar, testimoni, cabang, CTA | Slider otomatis 5 detik dengan titik navigasi |
| `/tentang` | Tentang | Banner, profil dan identitas lembaga, visi misi nilai, sejarah, struktur pimpinan, galeri, karier dan kerja sama | Statis |
| `/program` | Program | Banner, lompat ke program, 4 blok program, tabel biaya, fasilitas termasuk, FAQ biaya, CTA | Anchor link, FAQ accordion |
| `/program/kelas-12-utbk` | ProgramUTBK | Banner, ringkasan dan kartu harga, jadwal mingguan, porsi materi, 12 minggu pertama, kalender tryout, tutor, testimoni, FAQ, CTA | FAQ accordion |
| `/pengajar` | Pengajar | Banner dengan angka, filter dan 8 kartu tutor, cara memilih tutor, karier | Filter per bidang |
| `/cabang` | Cabang | Banner, kontak cepat, peta, 3 blok cabang, kontak dan formulir pertanyaan | Formulir ke WhatsApp |
| `/daftar` | Daftar | Banner, formulir pendaftaran, langkah setelah kirim, pratinjau pesan, tiga jaminan | Formulir ke WhatsApp dengan pratinjau langsung |

Komponen global di semua halaman: header (topbar info dan menu utama), footer, dan ShowcaseCTA All Fill Dev setelah footer.

## Arsitektur

Next.js App Router dengan semua halaman di-render statis saat build (SSG), tanpa API route dan tanpa database. Stack mengikuti pola tema sebelumnya (Karsa) supaya deploy dan perawatannya sama.

| Bagian | Pilihan | Catatan |
| --- | --- | --- |
| Framework | Next.js 15.5, App Router | Semua route statis, `generateStaticParams` untuk detail program |
| UI | React 19 | Server Component secara default |
| Bahasa | TypeScript \~5.9 | TypeScript 7 belum kompatibel |
| Styling | Tailwind CSS 4 | Token di blok `@theme` pada `globals.css` |
| Font | Plus Jakarta Sans, self-host di `src/fonts` | Dimuat lewat `next/font/local` |
| Gambar | `next/image` dari `public/images` | Hero slide pertama `priority`, sisanya lazy |
| Package manager | pnpm 10 | Lockfile ikut di-commit |
| Server | `next start` di VPS lewat pm2 | Di belakang Nginx aaPanel |

**Aturan client component.** Hanya empat bagian yang memakai `"use client"`: HeroSlider, MobileNav, TutorFilter, dan WaForm. Sisanya Server Component agar JavaScript di browser tetap kecil.

**Struktur folder:**

```text
asah/
  public/
    brand/allfilldev-logo.png
    images/            # 48 webp, lihat bagian Aset gambar
  src/
    app/
      layout.tsx       # font, Header, Footer, ShowcaseCTA
      page.tsx         # Beranda
      tentang/page.tsx
      program/page.tsx
      program/[slug]/page.tsx
      pengajar/page.tsx
      cabang/page.tsx
      daftar/page.tsx
      not-found.tsx
      sitemap.ts
      robots.ts
      globals.css
    components/        # Header, Footer, Logo, ShowcaseCTA, MobileNav, HeroSlider, TutorFilter, WaForm, Faq, PageBanner, SectionHeading
    sections/          # satu file per section, dikelompokkan per halaman (home/, tentang/, program/, dst.)
    content/           # data semua halaman, lihat Model konten
    lib/
      wa.ts            # buildWaUrl(text) dan template pesan
      cn.ts
    fonts/
```

**Pola halaman:** `page.tsx` hanya menyusun section, section membaca data dari `src/content`, dan komponen tidak menyimpan teks konten. Dengan begitu konten bisa diganti tanpa menyentuh layout.

## Model konten

Semua teks dan data di `src/content`, satu file per jenis data. Teks diambil apa adanya dari mockup.

| File | Isi | Dipakai di |
| --- | --- | --- |
| `site.ts` | Nama, url, kontak All Fill Dev, jam buka, menu, sosial | Header, Footer, metadata, WaForm |
| `programs.ts` | 4 program: jenjang, jadwal, durasi, harga, fitur, foto | Beranda, Program, Daftar |
| `programDetail.ts` | Isi halaman Kelas 12 + UTBK: jadwal mingguan, porsi materi, alur 12 minggu, tryout, FAQ | `/program/[slug]` |
| `pricing.ts` | Paket Reguler, Intensif UTBK, Privat dan baris tabel biaya | Program |
| `tutors.ts` | 8 tutor: nama, bidang, kategori, tahun, cabang, foto | Pengajar, detail program |
| `team.ts` | 5 pimpinan: nama, jabatan, bio singkat, foto | Beranda, Tentang |
| `branches.ts` | 3 cabang: alamat, fasilitas, program, foto, link maps dan WA | Beranda, Cabang, Daftar |
| `company.ts` | Profil, visi, misi, nilai, sejarah, fakta lembaga | Beranda, Tentang |
| `gallery.ts` | Foto fasilitas dan galeri kegiatan | Beranda, Tentang |
| `news.ts`, `testimonials.ts`, `faqs.ts` | Kabar, testimoni, FAQ per halaman | Beranda, Program, detail program |
| `hero.ts` | 4 slide hero dan interval | Beranda |

Tipe inti:

```ts
export type Img = { src: string; alt: string }

export type Program = {
  slug: 'smp-kelas-9' | 'sma-kelas-10-11' | 'kelas-12-utbk' | 'gap-year'
  label: string        // SMP, SMA, KELAS 12, ALUMNI
  title: string
  summary: string
  facts: { label: string; value: string }[]
  priceFrom: number    // rupiah per bulan, tatap muka
  image: Img
  hasDetail: boolean   // true hanya untuk kelas-12-utbk
}

export type Tutor = {
  name: string
  subjects: string
  category: 'mat' | 'lit' | 'ipa'
  since: number
  branch: 'Banyumanik' | 'Tembalang' | 'Simpang Lima'
  note: string
  image: Img
}

export type Branch = {
  id: 'banyumanik' | 'tembalang' | 'simpang-lima'
  name: string
  isHeadOffice: boolean
  address: string
  facilities: string[]
  programs: Program['slug'][]
  image: Img
  mapsUrl: string
}
```

Harga disimpan sebagai angka dan diformat oleh satu helper `formatRupiahShort()` (misal 450000 jadi Rp450rb), supaya tidak ada teks harga yang ditulis manual di banyak tempat.

## Komponen dan interaksi

| Komponen | Perilaku | Catatan teknis |
| --- | --- | --- |
| Header | Topbar gelap (jam, WA, email, IG) ikut tergulir. Baris menu putih sticky. Link aktif bergaris bawah biru | Server Component. Status aktif dari `usePathname` di sub-komponen kecil |
| MobileNav | Di bawah 1024 px menu jadi tombol hamburger yang membuka panel penuh, tombol Daftar tetap terlihat | Client. Kunci scroll body saat terbuka, tutup dengan Esc dan saat route berubah |
| HeroSlider | 4 foto crossfade 1,2 detik, ganti tiap 5 detik, 4 titik navigasi. Judul dan CTA tidak ikut bergeser | Client. Berhenti saat hover atau fokus, tidak autoplay bila `prefers-reduced-motion`, interval dari `hero.ts` |
| PageBanner | Banner foto gelap di halaman dalam: breadcrumb, judul, deskripsi | `next/image` fill dengan filter brightness 50% |
| TutorFilter | Chip Semua, Matematika & Penalaran, Literasi & Bahasa, IPA. Jumlah tutor ikut berubah | Client, state lokal. Kartu tetap berukuran sama saat jumlahnya sedikit |
| WaForm | Formulir Daftar dan Kontak. Pratinjau pesan berubah saat diketik. Tombol membuka `wa.me` di tab baru | Client. Wajib: nama dan nomor WA (format 08 atau 62). Pesan disusun di `lib/wa.ts` |
| Faq | Accordion, item pertama terbuka | `<details>` native, tanpa JavaScript |
| ShowcaseCTA | Tombol WhatsApp All Fill Dev setelah footer | Salin dari bingkis-hampers. Tidak ada tombol WA melayang lain |

**Format pesan WhatsApp dari halaman Daftar:**

```text
Halo Asah, saya mau daftar kelas gratis.
Nama: <nama>
WhatsApp: <nomor>
Kelas: <kelas>
Sekolah: <sekolah>
Program: <program>
Mode: Tatap muka, cabang <cabang> | Online
Waktu: <waktu>
Catatan: <catatan>
```

Semua CTA Coba Kelas Gratis, Daftar Sekarang, dan Pilih Paket mengarah ke `/daftar`, dengan program terpilih lewat query `?program=<slug>` bila datang dari kartu program. Link Chat cabang dan Tanya admin langsung membuka `wa.me` dengan pesan pendek. Query program dibaca di client lewat useSearchParams di dalam Suspense, supaya /daftar tetap halaman statis.

## Design tokens

Token diambil dari mockup dan ditulis di blok `@theme` pada `globals.css`.

| Token | Nilai | Dipakai untuk |
| --- | --- | --- |
| `--color-primary` | #2347FF | Tombol utama, link, angka fakta, aksen |
| `--color-primary-hover` | #1A36CC | Hover tombol dan link |
| `--color-primary-tint` | #EEF2FF | Latar ikon, badge |
| `--color-highlight` | #FFE14D | Label di atas latar gelap, garis kutipan, titik akhir timeline |
| `--color-ink` | #0B1220 | Judul, topbar, footer, CTA gelap |
| `--color-body` | #4A5568 | Paragraf |
| `--color-muted` | #5B6474 | Keterangan kecil |
| `--color-surface` | #F4F6F9 | Latar section selang-seling |
| `--color-line` | #E3E7EE | Border kartu dan tabel |
| `--color-hero` | #273042 | Latar hero dan banner sebelum foto termuat |
| `--color-logo` | #2347FF | Logo di header putih |
| `--color-logo-light` | #FFFFFF | Logo di footer gelap |

- **Font:** Plus Jakarta Sans 400, 500, 600, 700, 800. Judul halaman 56 sampai 64 px weight 800, judul section 44 px, paragraf 16 sampai 18 px. Di HP judul turun ke 36 sampai 40 px dengan `clamp()`.
- **Radius:** 10 px (tombol kecil), 14 px (input, foto kecil), 22 px (kartu), 28 px (blok besar), 999 px (tombol pill).
- **Layout:** container 1200 px dengan padding 32 px (20 px di HP). Jarak antar section 104 px di desktop, 64 px di HP.
- **Breakpoint:** pakai default Tailwind. Grid 4 kolom turun ke 2 kolom di `md` dan 1 kolom di bawah `sm`.
- **Kontras:** teks body #4A5568 di atas putih dan #F4F6F9 lolos AA. Teks putih di atas foto banner wajib memakai lapisan gelap minimal 50%.

## Aset gambar

Ada 48 file webp siap pakai di asah-assets.zip, sudah di-crop ke ukuran slot (total 2,3 MB). File mentah dari Flow disimpan di `Company-Profile/_assets/asah/` dan tidak ikut repo.

| Folder `public/images/` | File | Jumlah | Ukuran |
| --- | --- | --- | --- |
| `hero/` | hero-kelas, hero-diskusi, hero-tryout, hero-tim | 4 | 1376 × 688 |
| `banner/` | banner-tentang, -program, -utbk, -pengajar, -cabang, -daftar | 6 | 1376 × 400 |
| `program/` | program-smp, -sma, -utbk, -gapyear | 4 | 1024 × 768 |
| `program/` | utbk-kelas | 1 | 1376 × 768 |
| `fasilitas/` | fasilitas-kelas | 1 | 1024 × 853 |
| `fasilitas/` | fasilitas-klinik, -mandiri, -tryout, -konseling | 4 | 800 × 640 |
| `galeri/` | galeri-tryout, -konseling, -pelatihan, -kelas | 4 | 1152 × 768 |
| `galeri/` | galeri-pelepasan | 1 | 830 × 1200 |
| `galeri/` | sejarah-2014 | 1 | 1024 × 768 |
| `cabang/` | cabang-banyumanik, -tembalang, -simpanglima | 3 | 1024 × 768 |
| `kabar/` | kabar-gapyear, kabar-cabang | 2 | 1200 × 750 |
| `tim/` | pendiri, tim-hendra, -ratna, -andi, -dewi, -bagus | 6 | 896 × 1120 |
| `tutor/` | tutor-dimas, -nadia, -fajar, -sekar, -rizky, -intan, -yoga, -laras | 8 | 800 × 800 |
| `testimoni/` | testi-raka, -alya, -bima | 3 | 240 × 240 |

Aturan pemakaian:

- Foto gedung pusat di Tentang memakai cabang-banyumanik. Kabar tryout di Beranda memakai galeri-tryout.
- Foto bulat pimpinan di Tentang memakai file tim yang sama dengan `object-position: center 18%`.
- Kartu cabang 16:10 di Beranda memakai file 4:3 yang sama dengan `object-fit: cover`.
- Semua gambar lewat `next/image` dengan `sizes` yang sesuai lebar slot, supaya HP tidak mengunduh versi besar.

## SEO, performa, dan aksesibilitas

Target: Lighthouse mobile minimal 90 untuk Performance, Accessibility, Best Practices, dan SEO di semua halaman.

**SEO**

- Metadata per halaman lewat `generateMetadata`, dengan template judul `%s | Asah Bimbingan Belajar` dan deskripsi satu kalimat per halaman.
- Open Graph memakai hero-kelas (1376 × 688) dan `metadataBase` dari `site.url`.
- `sitemap.ts` dan `robots.ts` dibuat dari daftar route.
- Asah adalah brand fiktif dengan alamat dan nomor All Fill Dev. Rekomendasi: halaman di-set `noindex` dan tanpa JSON-LD organisasi, supaya tidak muncul di pencarian bimbel Semarang dan membingungkan orang (lihat Pertanyaan terbuka).

**Performa**

- Semua route statis. JavaScript client hanya untuk HeroSlider, MobileNav, TutorFilter, dan WaForm.
- Hero slide pertama `priority` dan `fetchPriority=high`, slide lain dimuat setelah halaman siap.
- Peta Google dimuat lazy (iframe `loading=lazy`) atau diganti gambar statis.
- Font self-host dengan `display: swap` dan hanya 5 weight.

**Aksesibilitas**

- Semua foto punya `alt` dari caption mockup. Foto dekoratif di banner memakai `alt` kosong karena judulnya sudah ada.
- HeroSlider berhenti saat hover atau fokus, tidak autoplay bila `prefers-reduced-motion`, dan titiknya tombol 44 × 44 px dengan `aria-label`. Ini memenuhi WCAG 2.2.2 untuk konten yang bergerak otomatis.
- Fokus keyboard terlihat di semua link dan tombol. Formulir memakai `<label>`, pesan error di bawah field, dan `aria-invalid`.
- Kontras teks minimal 4,5:1, termasuk label kecil abu.

## Deploy

Deploy ke VPS aaPanel dengan pm2, mengikuti pola tema sebelumnya. Nomor tema N dan port 30NN belum ditentukan. Perintah di bawah dijalankan Alan di VPS.

1. Cek port kosong: `ss -ltnp | grep ':30NN'`.
2. Di `/www/wwwroot/temaN.allfilldev.com`: `pnpm install --frozen-lockfile && pnpm build`.
3. `pm2 start node_modules/next/dist/bin/next --name temaN-allfilldev -- start -p 30NN -H 127.0.0.1`, lalu `pm2 save`. Cek `curl -I http://127.0.0.1:30NN` harus 200.
4. Backup `/www/server/panel/vhost/nginx/temaN.allfilldev.com.conf`, lalu tambah `location /` setelah baris include extension: `proxy_pass http://127.0.0.1:30NN`, `proxy_http_version 1.1`, header Host, X-Real-IP, X-Forwarded-For, X-Forwarded-Proto, timeout 60s, `proxy_buffering off` (salin dari conf tema7).
5. Komentari blok cache statis aaPanel (`gif|jpg|jpeg|png|bmp|swf` dan `js|css`), supaya CSS dan JS tidak 404.
6. `nginx -t && nginx -s reload`, lalu cek header `x-powered-by: Next.js`.
7. Pasang SSL Let's Encrypt di aaPanel. Kalau muncul halaman Congratulations, berarti blok proxy belum terpasang.

Aturan: tidak pernah `pm2 update` dan tidak me-restart app lain di VPS.

## Tahapan kerja

Total perkiraan sekitar 27 jam kerja, dikerjakan berurutan. Angka ini perkiraan, belum termasuk revisi setelah review.

| No | Tahap | Hasil | Perkiraan |
| --- | --- | --- | --- |
| 1 | Setup | Project Next.js, Tailwind 4, token, font, Logo, layout, Header, Footer, MobileNav, ShowcaseCTA | 3 jam |
| 2 | Konten | Semua file `src/content` dan tipe, `lib/wa.ts`, helper harga | 2 jam |
| 3 | Beranda | 13 section dan HeroSlider | 5 jam |
| 4 | Tentang | 7 section | 2,5 jam |
| 5 | Program dan detail | `/program` dan `/program/kelas-12-utbk` | 4 jam |
| 6 | Pengajar dan Cabang | TutorFilter, blok cabang, peta, formulir kontak | 3 jam |
| 7 | Daftar | WaForm dengan validasi dan pratinjau pesan | 2 jam |
| 8 | Aset | Salin 48 webp ke `public/images`, pasang `sizes`, isi tabel Gambar di README | 1 jam |
| 9 | QA | Responsif 375, 768, 1280, 1440 px, Lighthouse, `pnpm build`, screenshot desktop dan mobile | 3 jam |
| 10 | Deploy | Langkah pm2 dan Nginx, cek SSL | 1 jam |

Review Alan dijadwalkan setelah tahap 3 (Beranda), supaya pola komponen sudah benar sebelum halaman lain dikerjakan.

## Kriteria selesai

- [ ] Ketujuh halaman dan 404 tampil sesuai artboard di canvas, desktop dan HP.
- [ ] Tidak ada blok abu placeholder. Semua 48 foto terpasang lewat `next/image`.
- [ ] Hero slider berganti tiap 5 detik, bisa dipilih lewat titik, dan berhenti saat hover atau `prefers-reduced-motion`.
- [ ] Filter tutor bekerja dan jumlah tutor ikut berubah.
- [ ] Formulir Daftar dan Kontak memvalidasi nama dan nomor, lalu membuka WhatsApp 62895326422692 dengan pesan lengkap.
- [ ] Semua CTA mengarah ke `/daftar`, dan program dari kartu ikut terpilih.
- [ ] Kontak, alamat, jam, dan Instagram di seluruh situs sama dengan allfilldev.com.
- [ ] Logo All Fill Dev tampil biru di header dan putih di footer, dirender sebagai mask.
- [ ] ShowcaseCTA tampil setelah footer, tanpa tombol WA melayang lain.
- [ ] Tidak ada em dash di teks situs.
- [ ] `pnpm build` lolos tanpa error dan tanpa warning TypeScript.
- [ ] Lighthouse mobile minimal 90 di keempat kategori untuk Beranda dan Daftar.
- [ ] README berisi Stack, Jalankan, Halaman, Ubah konten, Gambar, dan Deploy.
- [ ] Situs live di `https://temaN.allfilldev.com` dengan SSL, app lain di VPS tidak tersentuh.

## Pertanyaan terbuka

Setiap pertanyaan sudah punya usulan default. Kalau tidak diubah, build jalan dengan default itu.

| No | Pertanyaan | Usulan default |
| --- | --- | --- |
| 1 | Nomor tema dan port berapa? | Belum ada default, perlu diputuskan sebelum deploy |
| 2 | Nama Asah tetap dipakai, padahal Dicoding punya program bernama Asah? | Tetap Asah, karena segmennya beda dan ini hanya mock portofolio |
| 3 | Halaman detail hanya untuk Kelas 12 + UTBK, atau keempat program? | Hanya UTBK sesuai mockup. Template `/program/[slug]` tetap disiapkan |
| 4 | Situs di-index Google atau `noindex`? | `noindex`, karena brand fiktif memakai alamat dan nomor All Fill Dev |
| 5 | Peta cabang pakai iframe Google Maps atau gambar statis? | Iframe dengan `loading=lazy` di halaman Cabang saja |
| 6 | Hero dan banner 1376 px cukup, atau diulang dari Flow versi 2K? | Pakai yang ada dulu, ganti kalau terlihat buram di layar 1440 px |
| 7 | Foto pendiri dan tim-hendra kurang mirip, perlu generate ulang? | Pakai apa adanya |
| 8 | Kartu Kabar perlu halaman detail? | Tidak, tetap kartu statis tanpa link |
