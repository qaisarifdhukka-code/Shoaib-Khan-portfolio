import { FadeIn, SectionLabel, GoldLine } from '@/components/ui'

const items = [
  { title: 'Technical Accuracy', description: 'Every render is built from your CAD drawings — not approximated. Dimensions, materials, and structural logic are preserved throughout.' },
  { title: 'Consultant Mindset', description: 'I engage with the brief before opening the software. Understanding the end use — sales, approval, or investor presentation — shapes every decision.' },
  { title: 'Deadline Reliability', description: 'Timelines are agreed before work begins and met without exception. Rush escalation is available for time-critical projects.' },
  { title: 'International Standard', description: 'Outputs are calibrated to the expectations of global markets — precise in lighting, material accuracy, and stylistic register for each project context.' },
]

export default function ConsultantDifference() {
  return (
    <section className="section-light">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          <FadeIn className="space-y-8">
            <SectionLabel number="03" label="The Difference" light />
            <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(2rem,4vw,3.5rem)', lineHeight: 1.05 }}
              className="text-[#1A1815]">
              A visualizer
              <br />who thinks like
              <br /><em className="text-[#8A7444]">an architect.</em>
            </h2>
            <p className="text-[#6B6560] font-light leading-relaxed max-w-md" style={{ fontFamily: 'var(--font-body)' }}>
              Most rendering studios treat your brief as a technical instruction. I treat it as a design problem — one that requires understanding your client, your timeline, and what the image needs to achieve.
            </p>
          </FadeIn>

          <div className="space-y-0">
            {items.map((item, i) => (
              <FadeIn key={item.title} delay={i * 100}>
                <div className="border-t border-[#EDE9E2] py-8">
                  <div className="flex gap-6">
                    <GoldLine className="mt-2 shrink-0" />
                    <div>
                      <h3 className="text-[#1A1815] mb-2 tracking-tight" style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
                        {item.title}
                      </h3>
                      <p className="text-[#6B6560] text-sm leading-relaxed font-light" style={{ fontFamily: 'var(--font-body)' }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
