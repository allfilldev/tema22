'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { Tutor } from '@/content/types'
import { cn } from '@/lib/cn'

type Props = {
  tutors: Tutor[]
  categories: { id: 'all' | Tutor['category']; label: string }[]
}

/** Warna bingkai kartu per bidang. */
const frame: Record<Tutor['category'], string> = { mat: 'border-primary', lit: 'border-orange', ipa: 'border-green' }

/**
 * Chip filter bidang dan grid kartu tutor. Kartu memakai grid kolom tetap
 * sehingga ukurannya sama walau hasil filter hanya dua kartu.
 */
export function TutorFilter({ tutors, categories }: Props) {
  const [cat, setCat] = useState<Props['categories'][number]['id']>('all')
  const list = cat === 'all' ? tutors : tutors.filter((t) => t.category === cat)

  return (
    <>
      <div role="group" aria-label="Filter bidang" className="flex flex-wrap items-center gap-2">
        {categories.map((c) => {
          const on = c.id === cat
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => setCat(c.id)}
              className={cn(
                'min-h-11 cursor-pointer rounded-full border-2 px-[18px] py-2.5 text-[15px] transition-colors',
                on ? 'border-primary bg-primary font-extrabold text-white' : 'border-line-strong bg-white font-bold text-ink hover:border-ink',
              )}
            >
              {c.label}
            </button>
          )
        })}
        <p className="caps m-0 w-full text-[13px] text-muted sm:ml-auto sm:w-auto" aria-live="polite">
          {list.length} TUTOR
        </p>
      </div>
      <ul className="mt-8 mb-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((t) => (
          <li key={t.name} className={cn('rounded-[26px] border-[3px] p-3', frame[t.category])}>
            <article>
              <div className="relative aspect-square overflow-hidden rounded-input bg-media">
                <Image src={t.image.src} alt={t.image.alt} fill sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 100vw" className="object-cover" />
              </div>
              <div className="px-2 pt-4 pb-2">
                <h3 className="m-0 text-lg">{t.name}</h3>
                <p className="mt-1 mb-0 text-sm leading-normal font-semibold text-primary">{t.subjects}</p>
                <p className="mt-2.5 mb-0 text-sm leading-[1.55] text-body">{t.note}</p>
                <p className="caps mt-3 mb-0 border-t border-dashed border-line-strong pt-3 text-xs text-muted">
                  SEJAK {t.since} · {t.branch.toUpperCase()}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  )
}
