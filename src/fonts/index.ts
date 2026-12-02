import localFont from 'next/font/local'

/** Plus Jakarta Sans untuk teks. Self-host, tidak memanggil Google Fonts saat runtime. */
export const jakarta = localFont({
  src: [
    { path: './PlusJakartaSans-400.woff2', weight: '400', style: 'normal' },
    { path: './PlusJakartaSans-500.woff2', weight: '500', style: 'normal' },
    { path: './PlusJakartaSans-600.woff2', weight: '600', style: 'normal' },
    { path: './PlusJakartaSans-700.woff2', weight: '700', style: 'normal' },
    { path: './PlusJakartaSans-800.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-jakarta',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
})

/** Nunito untuk judul (h1 sampai h3) dan angka besar. Subset latin, OFL. */
export const nunito = localFont({
  src: [
    { path: './Nunito-700.woff2', weight: '700', style: 'normal' },
    { path: './Nunito-800.woff2', weight: '800', style: 'normal' },
    { path: './Nunito-900.woff2', weight: '900', style: 'normal' },
  ],
  variable: '--font-nunito',
  display: 'swap',
  fallback: ['ui-rounded', 'system-ui', 'sans-serif'],
})
