import type { Metadata } from 'next'
import Link from 'next/link'
import { processSteps, faqs } from '@/lib/data'
import { FadeIn, SectionLabel, GoldLine, ArrowRight } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Process',
  description: 'How Ahmed Sunesara works — from discovery call to final delivery.',
}

export default function ProcessPage() {
  return (
    <>
      <section className="pt-40 pb-10 bg-[#080808] border-b border-[#1F1F1F]">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <FadeIn className="space-y-6">
              <SectionLabel number="—" label="Process" />
              <h1 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(3rem,7vw,7rem)', lineHeight: 0.95, letterSpacing: '-0.03em' }}
                className="text-[#F0EDE8]">
                How We Work<br />Together
              </h1>
            </FadeIn>
            <FadeIn delay={200}>
              <p className="body-text">Every project follows a clear six-step process. You know what is happening, when it is happening, and what is expected from both sides at every stage.</p>
            </FadeIn>
          </div>
        </div>
      </section>

      {processSteps.map((step, i) => {
        const isLight = i % 2 !== 0  // 0,2,4 = dark; 1,3,5 = light
        return (
          <section
            key={step.step}
            className={isLight ? 'bg-[#F7F4EF] py-0' : 'bg-[#080808] py-0'}
          >
            <div className="container-site">
              <FadeIn>
                <div
                  className={`border-t py-10 md:py-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 group ${
                    isLight ? 'border-[#E5E0D8]' : 'border-[#1F1F1F]'
                  }`}
                >
                  <div className="md:col-span-1">
                    <span
                      style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: '3rem', lineHeight: 1 }}
                      className={`group-hover:!text-[#C4A962] transition-colors duration-500 ${
                        isLight ? 'text-[#E5E0D8]' : 'text-[#1F1F1F]'
                      }`}
                    >
                      {step.step}
                    </span>
                  </div>
                  <div className="md:col-span-7 space-y-3">
                    <h2
                      style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.25rem,2vw,1.75rem)' }}
                      className={isLight ? 'text-[#1A1815]' : 'text-[#F0EDE8]'}
                    >
                      {step.title}
                    </h2>
                    <span className="gold-line block" />
                    <p
                      className={`font-light leading-relaxed ${isLight ? 'text-[#6B6560]' : 'text-[#A8A49F]'}`}
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {step.description}
                    </p>
                  </div>
                  <div className="md:col-span-4 flex md:justify-end md:items-start">
                    <div className="space-y-1">
                      <p className="label-text text-[0.6rem]">Typical Duration</p>
                      <p
                        className={`font-light text-sm ${isLight ? 'text-[#6B6560]' : 'text-[#4A4845]'}`}
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {step.duration}
                      </p>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { label: 'File Formats', items: ['JPEG (web + print)', 'TIFF (archival quality)', 'Layered PSD (on request)', 'MP4 4K video', 'DWG / PDF'] },
              { label: 'Revision Policy', body: 'Two rounds of revisions are included. Each round should be submitted as a consolidated list. Additional rounds are available at a flat rate agreed in advance.' },
              { label: 'Payment Terms', body: '50% deposit required before work begins. Balance due on final delivery. International payments via Wise or bank transfer.' },
            ].map((block, i) => (
              <FadeIn key={block.label} delay={i * 100} className="space-y-4">
                <SectionLabel label={block.label} light />
                <GoldLine />
                {'items' in block ? (
                  <ul className="space-y-2">
                    {block.items!.map((f) => (
                      <li key={f} className="font-light text-[#6B6560] text-sm flex items-center gap-3" style={{ fontFamily: 'var(--font-body)' }}>
                        <span className="w-1 h-1 bg-[#8A7444] rounded-full shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="font-light text-[#6B6560] text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>{block.body}</p>
                )}
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-void">
        <div className="container-site">
          <FadeIn className="space-y-4 mb-16">
            <SectionLabel label="FAQ" />
            <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.75rem,3vw,3rem)' }}
              className="text-[#F0EDE8]">Common Questions</h2>
          </FadeIn>
          <div className="space-y-0">
            {faqs.map((faq, i) => (
              <FadeIn key={faq.question} delay={i * 60}>
                <div className="border-t border-[#1F1F1F] py-8 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16">
                  <p className="font-light text-[#F0EDE8]" style={{ fontFamily: 'var(--font-body)' }}>{faq.question}</p>
                  <p className="font-light text-[#8A8580] text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>{faq.answer}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={400} className="mt-16 pt-12 border-t border-[#1F1F1F] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <p className="font-light text-[#8A8580]" style={{ fontFamily: 'var(--font-body)' }}>Have a question not answered here?</p>
            <Link href="/contact" className="btn-outline">Ask Directly <ArrowRight size={14} /></Link>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
