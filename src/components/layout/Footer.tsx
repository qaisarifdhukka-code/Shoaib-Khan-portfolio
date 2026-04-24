import Link from 'next/link'
import { siteConfig } from '@/lib/data'
import { BehanceIcon, ArtStationIcon, LinkedInIcon } from '@/components/ui'

const links = [
  { href: '/work',     label: 'Work' },
  { href: '/about',    label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/process',  label: 'Process' },
  { href: '/contact',  label: 'Contact' },
]

const socialIcons: Record<string, React.ReactNode> = {
  behance:    <BehanceIcon size={16} />,
  artstation: <ArtStationIcon size={16} />,
  linkedin:   <LinkedInIcon size={16} />,
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    /* Gold top border signals premium brand quality */
    <footer className="bg-[#080808] border-t border-[#C4A962]/20">
      <div className="container-site py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          <div className="space-y-4">
            <div>
              <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300 }}
                className="text-2xl text-[#F0EDE8]">
                Shoaib Khan
              </p>
              <p className="label-text mt-1">3D Visualization Consultant</p>
            </div>
            <p className="body-text text-sm max-w-xs">
              Transforming architectural concepts into photorealistic experiences for developers, architects, and designers worldwide.
            </p>
            {/* Pulsing availability dot */}
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                {siteConfig.available && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-60" />
                )}
                <span className={`relative inline-flex rounded-full h-2 w-2 ${siteConfig.available ? 'bg-green-500' : 'bg-[#4A4845]'}`} />
              </span>
              <span className="label-text text-[0.65rem]">
                {siteConfig.available ? 'Available for projects' : 'Currently unavailable'}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <p className="label-text">Navigation</p>
            <nav className="flex flex-col gap-3">
              {links.map((l) => (
                <Link key={l.href} href={l.href}
                  className="text-[#8A8580] text-sm hover:text-[#F0EDE8] transition-colors duration-300 font-light w-fit"
                  style={{ fontFamily: 'var(--font-body)' }}>
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <p className="label-text">Contact</p>
            <div className="flex flex-col gap-3">
              <a href={`mailto:${siteConfig.email}`}
                className="text-[#8A8580] text-sm hover:text-[#C4A962] transition-colors duration-300 font-light"
                style={{ fontFamily: 'var(--font-body)' }}>
                {siteConfig.email}
              </a>
              <a href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`}
                target="_blank" rel="noopener noreferrer"
                className="text-[#8A8580] text-sm hover:text-[#C4A962] transition-colors duration-300 font-light"
                style={{ fontFamily: 'var(--font-body)' }}>
                WhatsApp
              </a>
              <p className="text-[#4A4845] text-sm font-light" style={{ fontFamily: 'var(--font-body)' }}>
                {siteConfig.location}
              </p>
            </div>
            {/* Social icons with gold hover */}
            <div className="flex gap-5 pt-2">
              {Object.entries(siteConfig.socials).map(([platform, url]) => (
                <a key={platform} href={url} target="_blank" rel="noopener noreferrer"
                  aria-label={platform}
                  className="text-[#4A4845] hover:text-[#C4A962] transition-colors duration-300">
                  {socialIcons[platform] ?? (
                    <span className="label-text text-[0.65rem] capitalize">{platform}</span>
                  )}
                </a>
              ))}
            </div>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-[#1F1F1F] flex flex-col md:flex-row justify-between gap-4">
          <p className="text-[#4A4845] text-xs" style={{ fontFamily: 'var(--font-mono)' }}>
            © {year} Shoaib Khan. All rights reserved.
          </p>
          <p className="text-[#4A4845] text-xs" style={{ fontFamily: 'var(--font-mono)' }}>
            Mumbai, India — Available Globally
          </p>
        </div>
      </div>
    </footer>
  )
}
