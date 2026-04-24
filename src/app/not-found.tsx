import Link from 'next/link'
import { ArrowRight } from '@/components/ui'

export default function NotFound() {
  return (
    <section className="min-h-screen bg-[#080808] flex items-center">
      <div className="container-site">
        <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: '20vw', color: '#1F1F1F', lineHeight: 1 }}
          className="block select-none">
          404
        </span>
        <div className="mt-8 space-y-6 max-w-md">
          <h1 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.5rem,3vw,2.5rem)' }}
            className="text-[#F0EDE8]">
            Page not found.
          </h1>
          <p className="body-text">The page you are looking for does not exist or has been moved.</p>
          <Link href="/" className="btn-primary">Back to Home <ArrowRight size={14} /></Link>
        </div>
      </div>
    </section>
  )
}
