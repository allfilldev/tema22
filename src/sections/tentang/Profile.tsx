import Image from 'next/image'
import { Pill } from '@/components/Pill'
import { profile } from '@/content/company'
import { aos } from '@/lib/aos'

/** Profil lembaga dan tabel identitas. */
export function Profile() {
  return (
    <section className="section-y">
      <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="min-w-0" {...aos(0)}>
          <Pill tone="yellow">{profile.eyebrow}</Pill>
          <p className="mt-4 mb-0 text-[24px] leading-[1.35] font-bold tracking-[-0.02em] md:text-[30px]">{profile.lead}</p>
          {profile.paragraphs.map((p, i) => (
            <p key={i} className={`${i === 0 ? 'mt-6' : 'mt-4'} mb-0 text-[17px] leading-[1.75] text-body`}>
              {p}
            </p>
          ))}
        </div>
        <div className="min-w-0" {...aos(1)}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-media">
            <Image src={profile.image.src} alt={profile.image.alt} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
          </div>
          <dl className="mt-5 mb-0 overflow-hidden rounded-[20px] border border-line text-[15px]">
            {profile.identity.map((row) => (
              <div key={row.label} className="flex gap-4 border-b border-line px-5 py-3.5 last:border-b-0">
                <dt className="w-[110px] flex-none text-muted sm:w-[130px]">{row.label}</dt>
                <dd className="m-0 leading-normal font-semibold">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
