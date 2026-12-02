import { branches } from '@/content/branches'
import { branchTone } from '@/content/branchTone'
import { site } from '@/content/site'
import { cn } from '@/lib/cn'
import { buildWaUrl } from '@/lib/wa'
import { aos } from '@/lib/aos'

/** Chip jam, WA, email, lalu peta Google Maps (lazy) dan penanda cabang. */
export function QuickContact() {
  const chip = 'inline-flex min-h-11 items-center rounded-btn border border-line-strong bg-white px-3.5 py-2.5 text-[15px] text-ink no-underline'
  const tag = 'caps mr-2 text-xs text-muted'
  return (
    <section className="pt-12 md:pt-14">
      <div className="wrap">
        <div className="flex flex-wrap gap-2.5">
          <span className={chip}>
            <span className={tag}>JAM</span>
            {site.contact.hours}
          </span>
          <a href={buildWaUrl()} target="_blank" rel="noopener noreferrer" className={`${chip} hover:border-ink hover:text-ink`}>
            <span className={tag}>WA</span>
            {site.contact.whatsappDisplay}
          </a>
          <a href={`mailto:${site.contact.email}`} className={`${chip} hover:border-ink hover:text-ink`}>
            <span className={tag}>EMAIL</span>
            {site.contact.email}
          </a>
        </div>
        <div {...aos()} className="relative mt-6 h-80 overflow-hidden rounded-[24px] border border-line bg-media lg:h-[432px]">
          <iframe
            src={site.contact.mapsEmbed}
            title="Peta lokasi kantor pusat Asah di Banyumanik, Semarang"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
        <ul className="mt-4 mb-0 flex list-none flex-wrap gap-2 p-0">
          {branches.map((b) => (
            <li key={b.id}>
              <a
                href={`#${b.id}`}
                className={cn(
                  'inline-flex min-h-11 items-center rounded-full px-3.5 py-2 text-sm font-extrabold no-underline shadow-[0_8px_20px_rgba(11,18,32,.12)] hover:underline',
                  branchTone[b.id].pill,
                )}
              >
                {b.code} · {b.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
