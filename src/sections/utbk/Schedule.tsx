import type { ProgramDetail } from '@/content/programDetail'
import { Pill } from '@/components/Pill'
import { cn } from '@/lib/cn'
import { toneBg } from './tones'
import { aos } from '@/lib/aos'

/** Warna kepala baris sesi berurutan. */
const sessionBg = ['bg-primary', 'bg-purple']

/** Jadwal mingguan dua sesi. Di HP tabel bisa digeser ke samping. */
export function Schedule({ detail }: { detail: ProgramDetail }) {
  const s = detail.schedule
  return (
    <section className="py-16 md:py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Pill tone="green">JADWAL MINGGUAN</Pill>
            <h2 className="h2-section mt-3">{s.title}</h2>
          </div>
          <ul className="m-0 flex list-none flex-wrap gap-4 p-0 text-sm text-body">
            {s.legend.map((l) => (
              <li key={l.tone} className="flex items-center gap-2">
                <span aria-hidden="true" className={cn('h-2.5 w-2.5 rounded-full', toneBg[l.tone])} />
                {l.label}
              </li>
            ))}
          </ul>
        </div>
        <div {...aos()} className="mt-10 overflow-x-auto" tabIndex={0} role="region" aria-label="Jadwal mingguan, geser ke samping di layar kecil">
          <table className="w-full min-w-[960px] border-separate border-spacing-2 text-sm">
            <thead>
              <tr>
                <th scope="col" className="caps w-[120px] px-2 pb-1 text-left text-xs font-medium text-muted">
                  SESI
                </th>
                {s.days.map((d) => (
                  <th key={d} scope="col" className="caps px-2 pb-1 text-left text-xs font-medium text-muted">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.sessions.map((session, si) => (
                <tr key={session.name}>
                  <th scope="row" className={cn('rounded-xl p-3.5 text-left text-white', sessionBg[si % sessionBg.length])}>
                    <span className="block font-bold">{session.name}</span>
                    <span className="caps mt-0.5 block text-xs font-bold text-white/80">{session.time}</span>
                  </th>
                  {session.cells.map((c, i) =>
                    c.kind === 'subject' ? (
                      <td key={i} className="rounded-xl bg-surface p-3.5 align-top">
                        <span className="flex items-start gap-2 font-semibold">
                          <span aria-hidden="true" className={cn('mt-[5px] h-2 w-2 flex-none rounded-full', toneBg[c.tone])} />
                          {c.label}
                        </span>
                      </td>
                    ) : (
                      <td key={i} className={cn('rounded-xl p-3.5 align-top', c.highlight ? 'border border-primary-soft bg-primary-tint' : 'bg-surface')}>
                        <span className={cn('block', c.highlight ? 'font-bold text-primary' : 'font-semibold')}>{c.label}</span>
                        <span className="mt-0.5 block text-xs text-body">{c.sub}</span>
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 mb-0 text-sm text-muted">{s.note}</p>
      </div>
    </section>
  )
}
