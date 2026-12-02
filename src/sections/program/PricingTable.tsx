import Link from 'next/link'
import { Pill } from '@/components/Pill'
import { onlinePriceFrom, plans, pricingRows } from '@/content/pricing'
import { daftarHref } from '@/content/programs'
import { cn } from '@/lib/cn'
import { formatRupiahShort } from '@/lib/format'
import { aos } from '@/lib/aos'

/** Tabel perbandingan paket. Di HP tabel bisa digeser ke samping. */
export function PricingTable() {
  const cell = (featured: boolean) => cn('px-6 py-4 border-t', featured ? 'border-[#DCE3FF] bg-primary-tint' : 'border-line')
  return (
    <section id="biaya" className="bg-surface py-16 md:py-24">
      <div className="wrap">
        <Pill tone="blue">BIAYA</Pill>
        <h2 className="h2-section mt-3 md:text-[46px]">Bandingkan paket</h2>
        <p className="mt-3 mb-0 text-[17px] text-body">Harga per bulan, sudah termasuk modul dan tryout.</p>

        <div {...aos()} className="mt-10 overflow-x-auto rounded-[24px] border border-line bg-white" tabIndex={0} role="region" aria-label="Tabel biaya, geser ke samping di layar kecil">
          <table className="w-full min-w-[780px] border-collapse text-[15px]">
            <caption className="sr-only">Perbandingan paket Reguler, Intensif UTBK, dan Privat untuk kelas tatap muka</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[28%] p-6 text-left align-bottom">
                  <span className="caps text-xs text-muted">KELAS TATAP MUKA</span>
                </th>
                {plans.map((p) => (
                  <th key={p.id} scope="col" className={cn('p-6 text-left align-bottom', p.featured && 'bg-primary-tint')}>
                    <span className={cn('caps block text-xs', p.featured ? 'text-primary' : 'text-muted')}>{p.audience}</span>
                    <span className="mt-1.5 block text-[19px]">{p.name}</span>
                    <span className="mt-2 block text-[32px] font-extrabold tracking-[-0.03em]">{formatRupiahShort(p.price)}</span>
                    <span className="text-sm font-normal text-muted">{p.unit}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pricingRows.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="border-t border-line px-6 py-4 text-left font-normal text-body">
                    {row.label}
                  </th>
                  {row.values.map((v, i) => (
                    <td key={plans[i].id} className={cn(cell(plans[i].featured), v === null && 'text-muted')}>
                      {v ?? 'Tidak termasuk'}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="border-t border-line px-6 py-5" />
                {plans.map((p) => (
                  <td key={p.id} className={cn(cell(p.featured), 'py-5')}>
                    <Link
                      href={daftarHref(p.program)}
                      aria-label={`${p.cta}, paket ${p.name}`}
                      className={cn(
                        'inline-flex min-h-11 items-center rounded-btn px-[18px] py-3 font-semibold no-underline',
                        p.featured
                          ? 'bg-primary text-white hover:bg-primary-hover hover:text-white'
                          : 'border-[1.5px] border-line-strong text-ink hover:border-ink hover:text-ink',
                      )}
                    >
                      {p.cta}
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 mb-0 text-sm text-muted">
          Harga kelas tatap muka. Kelas online tersedia mulai {formatRupiahShort(onlinePriceFrom)} per bulan.
        </p>
      </div>
    </section>
  )
}
