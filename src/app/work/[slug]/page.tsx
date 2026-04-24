import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { projects } from '@/lib/data'
import { FadeIn, SectionLabel, Tag, GoldLine } from '@/components/ui'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.id === params.slug)
  if (!project) return {}
  return { title: `${project.title} — Case Study`, description: project.brief }
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.id === params.slug)
  if (!project) notFound()

  const idx  = projects.findIndex((p) => p.id === params.slug)
  const prev = projects[idx - 1]
  const next = projects[idx + 1]

  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden bg-[#080808] flex items-end">
        <div className="absolute inset-0">
          <Image src={project.coverImage} alt={project.title} fill priority className="object-cover opacity-50" quality={80} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/30 to-transparent" />
        </div>
        <div className="container-site relative z-10 pb-16">
          <FadeIn>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map((tag) => <Tag key={tag} light>{tag}</Tag>)}
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(2rem,5vw,5rem)', letterSpacing: '-0.02em' }}
              className="text-[#F0EDE8] mb-3">
              {project.title}
            </h1>
            <div className="flex gap-6">
              <span className="label-text text-[0.65rem]">{project.location}</span>
              <span className="label-text text-[0.65rem] text-[#4A4845]">{project.year}</span>
              <span className="label-text text-[0.65rem] text-[#4A4845]">{project.category}</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Brief + Challenge */}
      <section className="section-light">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <FadeIn className="space-y-6">
              <SectionLabel label="The Brief" light />
              <GoldLine />
              <p className="font-light text-[#6B6560] leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>{project.brief}</p>
            </FadeIn>
            <FadeIn delay={150} className="space-y-6">
              <SectionLabel label="The Challenge" light />
              <GoldLine />
              <p className="font-light text-[#6B6560] leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>{project.challenge}</p>
            </FadeIn>
          </div>

          <FadeIn delay={200} className="mt-16 pt-16 border-t border-[#EDE9E2] grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <SectionLabel label="Deliverables" light />
              <ul className="space-y-2">
                {project.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-3">
                    <span className="w-1 h-1 bg-[#C4A962] rounded-full shrink-0" />
                    <span className="font-light text-[#6B6560] text-sm" style={{ fontFamily: 'var(--font-body)' }}>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <SectionLabel label="Software Used" light />
              <div className="flex flex-wrap gap-2">
                {project.software.map((s) => (
                  <span key={s} className="font-mono text-xs text-[#6B6560] border border-[#EDE9E2] px-3 py-1.5">{s}</span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2D Plan + 3D Render */}
      <section className="section-void">
        <div className="container-site">
          <FadeIn className="mb-10">
            <SectionLabel label="Technical Process" />
            <p className="body-text text-sm mt-3">2D architectural drawing paired with final photorealistic render</p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1F1F1F]">
            <FadeIn className="bg-[#161616] p-2">
              <div className="aspect-[4/3] overflow-hidden">
                <Image src={project.floorPlan} alt={`${project.title} floor plan`} width={700} height={525} className="w-full h-full object-cover" />
              </div>
              <p className="label-text text-[0.6rem] p-3">2D Floor Plan — AutoCAD</p>
            </FadeIn>
            <FadeIn delay={150} className="bg-[#161616] p-2">
              <div className="aspect-[4/3] overflow-hidden">
                <Image src={project.coverImage} alt={`${project.title} render`} width={700} height={525} className="w-full h-full object-cover" />
              </div>
              <p className="label-text text-[0.6rem] p-3">Final 3D Render — {project.software[1]}</p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-32 bg-[#080808]">
        <div className="container-site">
          <FadeIn className="mb-10"><SectionLabel label="Full Gallery" /></FadeIn>
          <div className="space-y-px">
            {project.images.map((img, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="w-full aspect-video overflow-hidden">
                  <Image src={img} alt={`${project.title} view ${i + 1}`} width={1200} height={675} className="w-full h-full object-cover" quality={75} />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Prev / Next */}
      <div className="border-t border-[#1F1F1F] bg-[#161616]">
        <div className="container-site">
          <div className="grid grid-cols-2 divide-x divide-[#1F1F1F]">
            {prev ? (
              <Link href={`/work/${prev.id}`} className="group flex flex-col gap-1 py-8 px-4 hover:bg-[#080808]/50 transition-colors">
                <span className="label-text text-[0.6rem] text-[#4A4845]">← Previous</span>
                <span className="text-[#8A8580] group-hover:text-[#F0EDE8] transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.1rem' }}>
                  {prev.title}
                </span>
              </Link>
            ) : <div />}
            {next ? (
              <Link href={`/work/${next.id}`} className="group flex flex-col gap-1 items-end py-8 px-4 hover:bg-[#080808]/50 transition-colors">
                <span className="label-text text-[0.6rem] text-[#4A4845]">Next →</span>
                <span className="text-[#8A8580] group-hover:text-[#F0EDE8] transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.1rem' }}>
                  {next.title}
                </span>
              </Link>
            ) : <div />}
          </div>
        </div>
      </div>
    </>
  )
}
