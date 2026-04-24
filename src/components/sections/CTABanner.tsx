import Link from 'next/link'
import { FadeIn, ArrowRight } from '@/components/ui'

export default function CTABanner() {
  return (
    <section className="bg-[#161616] border-t border-[#1F1F1F] py-24 md:py-32">
      <div className="container-site">
        <FadeIn className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          <div className="space-y-4 max-w-2xl">
            <span className="gold-line block" />
            <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(2rem,4vw,3.5rem)', lineHeight: 1.05 }}
              className="text-[#F0EDE8]">
              Ready to make your
              <br />next project
              <br /><em className="text-[#C4A962]">unforgettable?</em>
            </h2>
          </div>
          <div className="flex flex-col gap-4 shrink-0">
            <Link href="/contact" className="btn-primary">
              Start a Project <ArrowRight size={14} />
            </Link>
            <Link href="/work" className="btn-ghost justify-center">
              View Portfolio First
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
