import { Button } from '@/components/Button'
import { Blob, Star, Wave } from '@/components/Decor'
import { HeroSlider } from '@/components/HeroSlider'
import { IconClipboard, IconUsers } from '@/components/icons'
import { hero } from '@/content/hero'

/** Hero biru: teks di kiri, bingkai foto miring dengan slider dan dua kartu melayang di kanan. */
export function Hero() {
  const { size, tryout } = hero.badges
  return (
    <section className="on-dark relative overflow-hidden bg-primary text-white">
      <Blob className="-top-40 -right-[140px] h-[420px] w-[420px] border-[56px] border-primary-ring" />
      <Blob className="bottom-10 -left-[60px] h-40 w-40 bg-primary-ring" />
      <div className="wrap relative grid items-center gap-14 pt-14 pb-[120px] lg:grid-cols-[1.12fr_1fr] lg:pt-[88px] lg:pb-[152px]">
        <div className="min-w-0">
          <p className="m-0 inline-block rounded-full bg-yellow px-4 py-2 text-sm font-extrabold text-ink">{hero.eyebrow}</p>
          <h1 className="mt-[22px] mb-0 text-[clamp(40px,7.4vw,64px)] leading-[1.04] font-black tracking-[-0.02em]">
            {hero.title.before}{' '}
            <span className="inline-block -rotate-2 rounded-[14px] bg-yellow px-3 text-ink">{hero.title.highlight}</span>
            {hero.title.after}
          </h1>
          <p className="mt-6 mb-0 max-w-[540px] text-[17px] leading-[1.65] text-on-primary md:text-[19px]">{hero.lead}</p>
          <div className="mt-[34px] flex flex-wrap gap-3">
            <Button href={hero.primary.href} variant="yellow" className="px-7 py-4">
              {hero.primary.label}
            </Button>
            <Button href={hero.secondary.href} variant="outline-light">
              {hero.secondary.label}
            </Button>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[560px] p-5 lg:max-w-none">
          <Blob className="-top-1.5 -left-1 h-[120px] w-[120px] bg-yellow" />
          <Star size={64} className="-top-[18px] -right-1.5 z-[2] text-green" />
          <Wave className="right-2.5 -bottom-3.5 z-[2] text-orange" />
          <div className="relative aspect-[5/4] rotate-2 overflow-hidden rounded-[36px] border-8 border-white bg-primary-ring shadow-[0_24px_50px_rgba(11,18,32,.25)]">
            <HeroSlider slides={hero.slides} interval={hero.interval} sizes="(min-width: 1024px) 520px, (min-width: 640px) 560px, 100vw" />
          </div>
          <div className="absolute bottom-9 -left-2 z-[3] flex items-center gap-3 rounded-[20px] bg-white px-[18px] py-3.5 text-ink shadow-[0_14px_30px_rgba(11,18,32,.2)]">
            <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-yellow">
              <IconUsers size={22} strokeWidth={2.2} />
            </span>
            <span>
              <span className="font-display block text-lg font-black">{size.title}</span>
              <span className="block text-[13px] text-body">{size.text}</span>
            </span>
          </div>
          <div className="absolute top-[72px] -right-2.5 z-[3] hidden items-center gap-2.5 rounded-[20px] bg-white px-4 py-3 text-ink shadow-[0_14px_30px_rgba(11,18,32,.2)] sm:flex">
            <span className="flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-orange">
              <IconClipboard size={20} strokeWidth={2.2} />
            </span>
            <span className="font-display text-base font-black">{tryout}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
