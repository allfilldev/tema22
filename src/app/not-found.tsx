import { Button } from '@/components/Button'

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-6 py-24">
      <p className="pill-label bg-yellow text-ink">404</p>
      <h1 className="h1-page">Halaman tidak ditemukan.</h1>
      <p className="m-0 max-w-[480px] text-[17px] leading-[1.6] text-body">
        Alamat yang kamu buka tidak ada atau sudah dipindah. Kembali ke beranda atau lihat program belajar kami.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button href="/">Kembali ke beranda</Button>
        <Button href="/program" variant="outline">
          Lihat program
        </Button>
      </div>
    </section>
  )
}
