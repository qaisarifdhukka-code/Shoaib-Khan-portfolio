'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { projects } from '@/lib/data'
import { FadeIn, SectionLabel, Tag, ArrowRight } from '@/components/ui'

const categories = ['All', 'Residential', 'Commercial', 'Hospitality']

export default function WorkPage() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <>
      <section className="pt-40 pb-12 bg-[#F7F4EF] border-b border-[#E5E0D8]">
        <div className="container-site">
          <FadeIn className="space-y-6">
            <SectionLabel number="01" label="Portfolio" />
            <h1 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(3rem,7vw,7rem)', lineHeight: 0.95, letterSpacing: '-0.03em' }}
              className="text-[#1A1815]">
              Selected Work
            </h1>
            <p className="font-light text-[#6B6560] max-w-xl" style={{ fontFamily: 'var(--font-body)', lineHeight: 1.75 }}>
              A curated selection of architectural visualization projects spanning residential, commercial, and hospitality sectors across international markets.
            </p>
          </FadeIn>

          <FadeIn delay={200} className="flex flex-wrap gap-2 mt-10 mb-2">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActive(cat)}
                className={`px-5 py-2 text-xs tracking-widest uppercase transition-all duration-300 border ${
                  active === cat
                    ? 'border-[#8A7444] text-[#8A7444] bg-[#8A7444]/8'
                    : 'border-[#E5E0D8] text-[#8A8580] hover:border-[#C4A962] hover:text-[#6B6560]'
                }`}
                style={{ fontFamily: 'var(--font-mono)' }}>
                {cat}
              </button>
            ))}
          </FadeIn>
        </div>
      </section>

      <section className="section-void">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project, i) => (
              <FadeIn key={project.id} delay={i * 80} className="bg-[#0D0D0D] border border-[#1F1F1F]">
                <Link href={`/work/${project.id}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden">
                    <Image src={project.coverImage} alt={project.title}
                      width={600} height={450}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="text-[#F0EDE8] group-hover:text-[#C4A962] transition-colors duration-300"
                        style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: '1.25rem' }}>
                        {project.title}
                      </h2>
                      <span className="label-text text-[0.6rem] shrink-0 mt-1">{project.year}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => <Tag key={tag} light>{tag}</Tag>)}
                    </div>
                    <div className="pt-4 flex items-center justify-between border-t border-[#1F1F1F]">
                      <p className="label-text text-[0.62rem] text-[#4A4845] uppercase tracking-wider">{project.location}</p>
                      <div className="flex items-center gap-2 text-[#C4A962] transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 opacity-0 group-hover:opacity-100">
                        <span className="label-text text-[0.62rem]">View Case Study</span>
                        <ArrowRight size={11} />
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
