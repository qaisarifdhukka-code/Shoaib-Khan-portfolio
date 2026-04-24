import { testimonials } from '@/lib/data'
import { FadeIn, SectionLabel } from '@/components/ui'

export default function Testimonials() {
  return (
    <section className="section-void border-t border-[#1F1F1F]">
      <div className="container-site">
        <FadeIn className="mb-16">
          <SectionLabel number="04" label="Client Testimonials" />
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1F1F1F]">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 120} className="bg-[#080808] p-8 md:p-10 space-y-6">
              <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '4rem', color: '#1F1F1F', lineHeight: 1 }}>"</span>
              <p className="font-light text-[#8A8580] leading-relaxed text-sm md:text-base" style={{ fontFamily: 'var(--font-body)' }}>
                {t.quote}
              </p>
              <div className="pt-4 border-t border-[#1F1F1F]">
                <p className="text-[#F0EDE8] text-sm" style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>{t.name}</p>
                <p className="text-[#4A4845] text-xs mt-0.5 font-light" style={{ fontFamily: 'var(--font-body)' }}>{t.title}</p>
                <p className="label-text text-[0.6rem] mt-2">{t.company} · {t.country}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
