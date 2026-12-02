import Link from 'next/link'
import { footerNav, site } from '@/content/site'
import { Logo } from './Logo'

/** Warna judul kolom footer, berurutan: LEMBAGA, PROGRAM. KANTOR PUSAT memakai oranye. */
const groupColors = ['text-yellow', 'text-green']

export function Footer() {
  const c = site.contact
  const link = 'text-on-dark no-underline hover:text-white'
  return (
    <footer className="on-dark bg-ink pb-8 text-white">
      <div aria-hidden="true" className="flex h-2.5">
        <span className="flex-1 bg-primary" />
        <span className="flex-1 bg-yellow" />
        <span className="flex-1 bg-orange" />
        <span className="flex-1 bg-green" />
        <span className="flex-1 bg-purple" />
      </div>
      <div className="wrap pt-14 md:pt-[72px]">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="max-w-[340px] flex-[1_1_280px]">
            <Link href="/" aria-label="Asah, ke beranda" className="inline-block text-logo-light hover:text-logo-light">
              <Logo className="h-[42px] w-[60px]" />
            </Link>
            <p className="font-display mt-5 mb-0 text-xl font-black">{site.fullName}</p>
            <p className="mt-2 mb-0 text-[15px] leading-[1.6] text-on-dark">{site.footerDescription}</p>
          </div>
          {footerNav.map((group, i) => (
            <div key={group.title} className="flex-[0_1_180px]">
              <p className={`m-0 text-[13px] font-bold tracking-[.08em] ${groupColors[i] ?? 'text-yellow'}`}>{group.title}</p>
              <ul className="mt-4 mb-0 flex list-none flex-col gap-2.5 p-0 text-[15px]">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className={link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="max-w-[300px] flex-[1_1_260px]">
            <p className="m-0 text-[13px] font-bold tracking-[.08em] text-orange">KANTOR PUSAT</p>
            <ul className="mt-4 mb-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-normal text-on-dark">
              <li>
                <a href={c.mapsUrl} target="_blank" rel="noopener noreferrer" className={link}>
                  {c.address}
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${c.whatsapp}`} className={link}>
                  {c.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${c.email}`} className={link}>
                  {c.email}
                </a>
              </li>
              <li>{c.hours}</li>
              <li>
                <a href={c.instagramUrl} className={link}>
                  {c.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-14 mb-0 border-t border-dark-line pt-6 text-sm text-on-dark-muted">{site.copyright}</p>
      </div>
    </footer>
  )
}
