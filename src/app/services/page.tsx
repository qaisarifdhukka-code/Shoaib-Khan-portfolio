import type { Metadata } from 'next'
import Link from 'next/link'
import { services } from '@/lib/data'
import { FadeIn, SectionLabel, GoldLine, ArrowRight } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Interior and exterior 3D visualization, walkthrough animation, and art direction services.',
}

export default function ServicesPage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-[#080808] border-b border-[#1F1F1F]">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <FadeIn className="space-y-6">
              <SectionLabel number="—" label="Services" />
              <h1 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(3rem,7vw,7rem)', lineHeight: 0.95, letterSpacing: '-0.03em' }}
                className="text-[#F0EDE8]">
                What I Offer
              </h1>
            </FadeIn>
            <FadeIn delay={200}>
              <p className="body-text">
                Each service is structured around a clear deliverable and a defined process. No ambiguous scopes, no surprise revisions — just a professional output that performs.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {services.map((service, i) => {
        const isLight = i % 2 !== 0  // even index (0,2,4) = dark; odd index (1,3) = light
        return (
          <section
            key={service.id}
            className={isLight ? 'bg-[#F7F4EF] py-16 md:py-20' : 'bg-[#080808] py-16 md:py-20'}
          >
            <div className="container-site">
              <FadeIn>
                <div className={`border-t py-2 ${isLight ? 'border-[#E5E0D8]' : 'border-[#1F1F1F]'}`}>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10">
                    <div className="lg:col-span-4 space-y-4">
                      <span className="font-mono text-[0.6rem] text-[#C4A962] tracking-widest">{service.number}</span>
                      <h2
                        style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.5rem,2.5vw,2.25rem)', lineHeight: 1.1 }}
                        className={isLight ? 'text-[#1A1815]' : 'text-[#F0EDE8]'}
                      >
                        {service.title}
                      </h2>
                      <span className="gold-line block" />
                    </div>
                    <div className="lg:col-span-5 space-y-5">
                      <p
                        className={`font-light leading-relaxed ${isLight ? 'text-[#6B6560]' : 'text-[#A8A49F]'}`}
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {service.description}
                      </p>
                      <div className="space-y-2">
                        <p className="label-text text-[0.62rem]">What&apos;s Included</p>
                        <ul className="space-y-1.5 mt-2">
                          {service.includes.map((item) => (
                            <li key={item} className="flex items-start gap-3">
                              <span className="w-1 h-1 bg-[#C4A962] rounded-full mt-2 shrink-0" />
                              <span
                                className={`font-light text-sm ${isLight ? 'text-[#6B6560]' : 'text-[#4A4845]'}`}
                                style={{ fontFamily: 'var(--font-body)' }}
                              >
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="lg:col-span-3 space-y-6">
                      <div className="space-y-2">
                        <p className="label-text text-[0.62rem]">Ideal For</p>
                        <p
                          className={`font-light text-sm leading-relaxed ${isLight ? 'text-[#6B6560]' : 'text-[#4A4845]'}`}
                          style={{ fontFamily: 'var(--font-body)' }}
                        >
                          {service.forWho}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <p className="label-text text-[0.62rem]">Deliverable</p>
                        <p
                          className={`font-light text-sm leading-relaxed ${isLight ? 'text-[#6B6560]' : 'text-[#4A4845]'}`}
                          style={{ fontFamily: 'var(--font-body)' }}
                        >
                          {service.deliverable}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </section>
        )
      })}

      <section className="section-light">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn className="space-y-6">
              <SectionLabel label="Pricing" light />
              <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.75rem,3vw,3rem)' }}
                className="text-[#1A1815]">
                Custom quotes,<br />not fixed packages.
              </h2>
              <p className="font-light text-[#6B6560] leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                Every project has different scope, scale, and deadline. Share your brief and I will provide a detailed quote within 24 hours.
              </p>
            </FadeIn>
            <FadeIn delay={200} className="bg-[#EDE9E2] p-10 space-y-8">
              <div className="space-y-4">
                <p className="label-text text-[0.62rem] text-[#8A7444]">What affects the quote</p>
                {['Number of renders', 'Project complexity and scale', 'Level of finishing and detail', 'Turnaround time required', 'File format and resolution'].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="w-1 h-1 bg-[#8A7444] rounded-full mt-2 shrink-0" />
                    <span className="font-light text-[#6B6560] text-sm" style={{ fontFamily: 'var(--font-body)' }}>{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn-outline-dark w-full justify-center">
                Request a Quote <ArrowRight size={14} />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  )
}
