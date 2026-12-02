import type { Metadata } from 'next'
import { PageBanner } from '@/components/PageBanner'
import { TutorFilter } from '@/components/TutorFilter'
import { tutorCategories, tutors, tutorStats } from '@/content/tutors'
import { Career } from '@/sections/pengajar/Career'
import { Selection } from '@/sections/pengajar/Selection'

/** Warna angka statistik di banner. */
const statColors = ['text-primary', 'text-orange-deep', 'text-purple']

export const metadata: Metadata = {
  title: 'Pengajar',
  description: 'Kenali delapan tutor tetap Asah untuk matematika, penalaran, literasi, bahasa, dan IPA di tiga cabang Semarang.',
}

export default function PengajarPage() {
  return (
    <>
      <PageBanner
        title="Pengajar Asah"
        description="Setiap tutor memegang bidang yang dia kuasai. Kamu bisa bertanya langsung ke tutor yang tepat, di kelas maupun di klinik soal."
        crumb="Pengajar"
        image={{ src: '/images/banner/banner-pengajar.webp', alt: 'delapan tutor Asah berdiri berjajar di ruang kelas, pakaian rapi polos' }}
        tone="green"
        starClass="text-primary"
      >
        <dl className="mt-7 mb-0 flex flex-wrap gap-3">
          {tutorStats.map((s, i) => (
            <div key={s.label} className="flex flex-col-reverse rounded-[20px] bg-white px-[22px] py-3 text-ink">
              <dt className="text-sm font-bold">{s.label}</dt>
              <dd className={`font-display m-0 text-[32px] leading-[1.3] font-black ${statColors[i % statColors.length]}`}>{s.value}</dd>
            </div>
          ))}
        </dl>
      </PageBanner>
      <section aria-label="Daftar tutor" className="pt-14 pb-16 md:pt-[72px] md:pb-24">
        <div className="wrap">
          <TutorFilter tutors={tutors} categories={tutorCategories} />
        </div>
      </section>
      <Selection />
      <Career />
    </>
  )
}
