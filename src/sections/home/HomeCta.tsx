import { Button } from '@/components/Button'
import { Blob, Star } from '@/components/Decor'
import { aos } from '@/lib/aos'

export function HomeCta() {
  return (
    <section className="section-y">
      <div className="wrap">
        <div {...aos(0, 'zoom-in')} className="relative flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[36px] bg-orange px-7 py-12 md:px-14 md:py-16">
          <Blob className="-top-[60px] -right-[60px] h-[200px] w-[200px] bg-yellow" />
          <Star size={64} className="bottom-[18px] left-[46%] hidden text-white md:block" />
          <div className="relative max-w-[620px]">
            <h2 className="h2-section md:text-[46px]">Yuk, kenalan dengan Asah!</h2>
            <p className="mt-4 mb-0 text-lg leading-[1.6] text-[#1F1208]">Kunjungi cabang terdekat, atau ikut satu kelas percobaan tanpa biaya.</p>
          </div>
          <div className="relative flex flex-wrap gap-3">
            <Button href="/daftar">Daftar Kelas Percobaan</Button>
            <Button href="/cabang" variant="light">
              Hubungi Kami
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
