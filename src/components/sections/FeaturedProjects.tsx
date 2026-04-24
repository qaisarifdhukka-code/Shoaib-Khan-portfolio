import Link from 'next/link'
import Image from 'next/image'
import { projects } from '@/lib/data'
import { FadeIn, SectionLabel, ArrowRight, Tag } from '@/components/ui'

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured)

  return (
    <section className="section-void">
      <div className="container-site">

        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <SectionLabel number="02" label="Selected Work" />
            <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(2rem,4vw,3.5rem)', letterSpacing: '-0.02em' }}
              className="text-[#F0EDE8]">
              Featured Projects
            </h2>
          </div>
          <Link href="/work" className="btn-ghost shrink-0">
            View All Work <ArrowRight size={14} />
          </Link>
        </FadeIn>

        <div className="space-y-0">
          {featured.map((project, i) => (
            <FadeIn key={project.id} delay={i * 120}>
              <Link href={`/work/${project.id}`}
                className="group flex flex-col md:flex-row gap-0 border-t border-[#1F1F1F] hover:border-[#C4A962] transition-colors duration-500 py-8 md:py-10">

                <span className="hidden md:block font-mono text-[0.6rem] text-[#4A4845] tracking-widest w-16 shrink-0 pt-1">
                  0{i + 1}
                </span>

                <div className="w-full md:w-64 lg:w-80 aspect-video md:aspect-[4/3] overflow-hidden shrink-0 mb-6 md:mb-0 md:mr-10">
                  <Image src={project.coverImage} alt={project.title}
                    width={400} height={300}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
                    </div>
                    <h3 className="text-[#F0EDE8] mb-3 group-hover:text-[#C4A962] transition-colors duration-300"
                      style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.5rem,2.5vw,2.25rem)' }}>
                      {project.title}
                    </h3>
                    <p className="body-text text-sm max-w-md line-clamp-3">{project.brief}</p>
                  </div>
                  <div className="flex items-center justify-between mt-6">
                    <div className="flex items-center gap-6">
                      <span className="label-text text-[0.62rem]">{project.location}</span>
                      <span className="label-text text-[0.62rem] text-[#4A4845]">{project.year}</span>
                    </div>
                    <span className="btn-ghost text-[#C4A962] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      View Case Study <ArrowRight size={12} />
                    </span>
                  </div>
                </div>

              </Link>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  )
}
