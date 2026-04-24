'use client'

// ─────────────────────────────────────────────────────────────────
// NEW FILE: src/components/sections/RenderGallery.tsx
//
// This replaces <Testimonials /> on the Home page.
// It shows a masonry-style render gallery with hover overlays.
// ─────────────────────────────────────────────────────────────────

import Image from 'next/image'
import Link from 'next/link'
import { FadeIn, SectionLabel } from '@/components/ui'
import { projects } from '@/lib/data'

// Pull all images from all projects and flatten into one gallery array
const galleryImages = projects.flatMap((p) =>
  p.images.map((img, idx) => ({
    src: img,
    project: p.title,
    category: p.category,
    location: p.location,
    slug: p.id,
    // vary heights across the grid for visual interest
    tall: idx === 0,
  }))
).slice(0, 9) // show max 9 images

export default function RenderGallery() {
  return (
    <section className="section-void border-t border-[#1F1F1F]">
      <div className="container-site">
        {/* Header */}
        <FadeIn className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="space-y-3">
            <SectionLabel number="04" label="Render Gallery" />
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: 'clamp(2rem,4vw,4rem)',
                lineHeight: 0.95,
                letterSpacing: '-0.02em',
              }}
              className="text-[#F0EDE8]"
            >
              Every pixel,<br />intentional.
            </h2>
          </div>
          <Link
            href="/work"
            className="label-text text-[0.65rem] text-[#4A4845] hover:text-[#C4A962] transition-colors duration-300 flex items-center gap-2 shrink-0"
          >
            View All Projects
            <span className="inline-block w-6 h-px bg-current" />
          </Link>
        </FadeIn>

        {/* Masonry-style grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-px space-y-px">
          {galleryImages.map((item, i) => (
            <FadeIn key={`${item.slug}-${i}`} delay={i * 60} className="break-inside-avoid">
              <Link href={`/work/${item.slug}`} className="block group relative overflow-hidden bg-[#161616]">
                {/* Image */}
                <div
                  className={`relative w-full overflow-hidden ${item.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
                >
                  <Image
                    src={item.src}
                    alt={`${item.project} — ${item.category}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />

                  {/* Dark overlay on hover */}
                  <div className="absolute inset-0 bg-[#080808]/0 group-hover:bg-[#080808]/60 transition-all duration-500" />

                  {/* Info overlay — slides up on hover */}
                  <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 p-5 space-y-1">
                    <p
                      className="text-[#F0EDE8] font-light text-sm leading-tight"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {item.project}
                    </p>
                    <p className="label-text text-[0.58rem] text-[#C4A962]">
                      {item.category} · {item.location}
                    </p>
                  </div>

                  {/* Corner arrow — appears on hover */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-7 h-7 border border-[#C4A962] flex items-center justify-center">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 8L8 2M8 2H3M8 2V7" stroke="#C4A962" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        {/* Bottom CTA */}
        <FadeIn delay={300} className="mt-16 pt-12 border-t border-[#1F1F1F] flex items-center justify-between">
          <p
            className="font-light text-[#4A4845] text-sm"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {projects.length}+ projects delivered across{' '}
            <span className="text-[#8A8580]">12 countries</span>
          </p>
          <Link
            href="/work"
            className="btn-primary"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Full Portfolio
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="ml-2">
              <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}
