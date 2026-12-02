import { programs } from '@/content/programs'

/** Chip lompat ke blok program dan tabel biaya. */
export function JumpNav() {
  const chip = 'inline-flex min-h-11 items-center rounded-full border px-[18px] py-2.5 text-[15px] font-semibold no-underline'
  return (
    <div className="border-b border-line">
      <nav aria-label="Lompat ke program" className="wrap flex flex-wrap items-center gap-2 py-5">
        <span className="mr-1.5 text-sm text-muted">Lompat ke:</span>
        {programs.map((p) => (
          <a key={p.slug} href={`#${p.slug}`} className={`${chip} border-line-strong bg-white text-ink hover:border-ink hover:text-ink`}>
            {p.title}
          </a>
        ))}
        <a href="#biaya" className={`${chip} border-ink bg-ink text-white hover:text-white`}>
          Biaya
        </a>
      </nav>
    </div>
  )
}
