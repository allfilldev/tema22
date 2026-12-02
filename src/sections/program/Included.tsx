import type { ComponentType } from 'react'
import { IconBook, IconChart, IconChat, IconClipboard, IconPin, IconVideo } from '@/components/icons'
import { Pill } from '@/components/Pill'
import { included, type IncludedIcon } from '@/content/pricing'
import { aos } from '@/lib/aos'

const icons: Record<IncludedIcon, ComponentType<{ size?: number; className?: string }>> = {
  book: IconBook,
  clipboard: IconClipboard,
  chart: IconChart,
  chat: IconChat,
  video: IconVideo,
  pin: IconPin,
}

/** Warna ikon berurutan (varian gelap supaya terbaca di latar putih). */
const iconColors = ['text-primary', 'text-orange-deep', 'text-green-deep', 'text-purple', 'text-yellow-deep']

/** Fasilitas yang sudah termasuk di semua paket. */
export function Included() {
  return (
    <section className="py-16 md:py-24">
      <div className="wrap">
        <Pill tone="purple">TERMASUK DI SEMUA PAKET</Pill>
        <h2 className="h2-section mt-3 md:text-[40px]">Tanpa biaya tambahan</h2>
        <ul className="mt-10 mb-0 grid list-none gap-3.5 p-0 md:grid-cols-2 lg:grid-cols-3">
          {included.map((item, i) => {
            const Icon = icons[item.icon]
            return (
              <li key={item.title} {...aos(i)} className="flex items-start gap-4 rounded-[18px] border border-line p-[22px]">
                <Icon size={24} className={`flex-none ${iconColors[i % iconColors.length]}`} />
                <div>
                  <h3 className="m-0 text-[17px]">{item.title}</h3>
                  <p className="mt-1.5 mb-0 text-[15px] leading-[1.55] text-body">{item.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
