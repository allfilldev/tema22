import { Pill } from '@/components/Pill'
import { tutorSelection } from '@/content/tutors'
import { aos } from '@/lib/aos'

/** Warna nomor tahap berurutan. */
const numColors = ['text-primary', 'text-orange-deep', 'text-green-deep']

/** Tiga tahap seleksi tutor. */
export function Selection() {
  return (
    <section className="bg-surface py-16 md:py-24">
      <div className="wrap">
        <Pill tone="yellow">CARA KAMI MEMILIH TUTOR</Pill>
        <h2 className="h2-section mt-3 max-w-[700px]">Tiga tahap sebelum masuk kelas</h2>
        <ol className="mt-12 mb-0 grid list-none gap-4 p-0 md:grid-cols-3">
          {tutorSelection.map((s, i) => (
            <li key={s.title} {...aos(i)} className="rounded-[22px] bg-white p-7">
              <p aria-hidden="true" className={`font-display m-0 text-[32px] font-black ${numColors[i % numColors.length]}`}>
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-[18px] mb-0 text-[19px]">{s.title}</h3>
              <p className="mt-2 mb-0 text-[15px] leading-[1.6] text-body">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
