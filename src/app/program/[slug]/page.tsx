import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CtaBand } from '@/components/CtaBand'
import { PageBanner } from '@/components/PageBanner'
import { getProgramDetail } from '@/content/programDetail'
import { daftarHref, getProgram, programs } from '@/content/programs'
import { FaqSection } from '@/sections/shared/FaqSection'
import { Portion } from '@/sections/utbk/Portion'
import { Roadmap } from '@/sections/utbk/Roadmap'
import { Schedule } from '@/sections/utbk/Schedule'
import { Summary } from '@/sections/utbk/Summary'
import { Tryouts } from '@/sections/utbk/Tryouts'
import { TutorsQuote } from '@/sections/utbk/TutorsQuote'

type Params = { slug: string }

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return programs.filter((p) => p.hasDetail).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const program = getProgram(slug)
  const detail = getProgramDetail(slug)
  if (!program || !detail) return {}
  return {
    title: program.title,
    description: detail.banner.description,
    openGraph: { images: [{ url: detail.banner.image.src }] },
  }
}

export default async function ProgramDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const program = getProgram(slug)
  const detail = getProgramDetail(slug)
  if (!program?.hasDetail || !detail) notFound()

  return (
    <>
      <PageBanner
        title={detail.banner.title}
        description={detail.banner.description}
        crumb={program.title}
        parent={{ label: 'Program', href: '/program' }}
        image={detail.banner.image}
        tone="blue"
        starClass="text-green"
      />
      <Summary detail={detail} />
      <Schedule detail={detail} />
      <Portion detail={detail} />
      <Roadmap detail={detail} />
      <Tryouts detail={detail} />
      <TutorsQuote detail={detail} />
      <FaqSection eyebrow="FAQ PROGRAM" tone="green" title={`Tentang ${program.title}`} items={detail.faqs} className="bg-surface py-16 md:py-24" />
      <div className="pt-16 md:pt-24">
        <CtaBand lead={detail.cta.lead} highlight={detail.cta.highlight} text={detail.cta.text} href={daftarHref(program.slug)} />
      </div>
    </>
  )
}
