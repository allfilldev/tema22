import Link from 'next/link'
import type { ReactNode } from 'react'
import { IconChat, IconInstagram, IconMail } from '@/components/icons'
import { Pill } from '@/components/Pill'
import { WaForm } from '@/components/WaForm'
import { kontakTopics } from '@/content/forms'
import { site } from '@/content/site'
import { buildWaUrl } from '@/lib/wa'
import { aos } from '@/lib/aos'

function ContactCard({ href, label, value, icon, tile, external }: { href: string; label: string; value: string; icon: ReactNode; tile: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="flex items-center gap-4 rounded-2xl bg-white px-[18px] py-4 text-ink no-underline hover:text-ink hover:shadow-[0_6px_20px_rgba(11,18,32,.06)]"
    >
      <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-xl text-ink ${tile}`}>{icon}</span>
      <span>
        <span className="caps block text-xs text-muted">{label}</span>
        <span className="mt-0.5 block font-semibold">{value}</span>
      </span>
    </a>
  )
}

/** Kartu kontak dan formulir pertanyaan ke WhatsApp. */
export function ContactSection() {
  return (
    <section className="bg-surface py-16 md:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div {...aos(0)}>
          <Pill tone="yellow">KONTAK</Pill>
          <h2 className="h2-section mt-3">Ada yang mau ditanyakan?</h2>
          <p className="mt-3.5 mb-0 text-[17px] leading-[1.6] text-body">
            Admin membalas di jam buka. Untuk daftar kelas gratis, pakai{' '}
            <Link href="/daftar" className="font-semibold">
              formulir pendaftaran
            </Link>{' '}
            supaya lebih cepat.
          </p>
          <div className="mt-7 flex flex-col gap-2.5">
            <ContactCard href={buildWaUrl()} label="WHATSAPP" value={site.contact.whatsappDisplay} icon={<IconChat size={22} />} tile="bg-yellow" external />
            <ContactCard href={`mailto:${site.contact.email}`} label="EMAIL" value={site.contact.email} icon={<IconMail size={22} />} tile="bg-green" />
            <ContactCard href={site.contact.instagramUrl} label="INSTAGRAM" value={site.contact.instagram} icon={<IconInstagram size={22} />} tile="bg-orange" external />
          </div>
        </div>
        <div {...aos(1)}>
          <WaForm variant="kontak" topics={kontakTopics} />
        </div>
      </div>
    </section>
  )
}
