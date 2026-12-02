import Image from 'next/image'
import { Button } from '@/components/Button'
import { branches } from '@/content/branches'
import { branchTone } from '@/content/branchTone'
import { getProgram } from '@/content/programs'
import { cn } from '@/lib/cn'
import { buildWaUrl, waMessages } from '@/lib/wa'
import { aos } from '@/lib/aos'

/** Tiga blok cabang dengan bingkai warna cabang. */
export function BranchBlocks() {
  return (
    <section className="pt-12 pb-16 md:pb-24">
      <div className="wrap flex flex-col gap-5">
        {branches.map((b) => (
          <article
            key={b.id}
            id={b.id}
            {...aos()}
            aria-labelledby={`${b.id}-title`}
            className={cn('grid gap-8 rounded-block border-[3px] p-4 lg:grid-cols-[1fr_1.3fr]', branchTone[b.id].border)}
          >
            <div className="relative aspect-[4/3] min-w-0 overflow-hidden rounded-[18px] bg-media">
              <Image src={b.image.src} alt={b.image.alt} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
            </div>
            <div className="flex min-w-0 flex-col px-2 pb-2 lg:py-4 lg:pr-4 lg:pl-0">
              <span
                className={cn(
                  'caps self-start px-3 py-[5px] text-xs',
                  b.isHeadOffice ? 'rounded-[7px]' : 'rounded-full',
                  branchTone[b.id].pill,
                )}
              >
                CABANG {b.code}
                {b.isHeadOffice && ' · PUSAT'}
              </span>
              <h2 id={`${b.id}-title`} className="mt-3.5 mb-0 text-[30px] font-black tracking-[-0.015em] md:text-4xl">
                {b.name}
              </h2>
              <p className="mt-2.5 mb-0 text-base leading-[1.6] text-body">{b.address}</p>
              <h3 className="caps mt-6 mb-0 text-xs font-bold text-muted">FASILITAS</h3>
              <ul className="mt-2.5 mb-0 flex list-none flex-wrap gap-2 p-0">
                {b.facilities.map((f) => (
                  <li key={f} className="rounded-[9px] bg-surface px-3 py-2 text-sm">
                    {f}
                  </li>
                ))}
              </ul>
              <h3 className="caps mt-5 mb-0 text-xs font-bold text-muted">PROGRAM</h3>
              <p className="mt-2 mb-0 text-[15px]">{b.programs.map((slug) => getProgram(slug)?.title).join(' · ')}</p>
              <div className="mt-auto flex flex-wrap gap-2.5 pt-7">
                <Button href={`/daftar?cabang=${b.id}`} shape="rounded">
                  Daftar di cabang ini
                </Button>
                <Button href={b.mapsUrl} variant="outline" shape="rounded" external>
                  Petunjuk arah
                </Button>
                <Button href={buildWaUrl(waMessages.branch(b.name))} variant="outline" shape="rounded" external>
                  Chat cabang
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
