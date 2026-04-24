'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import clsx from 'clsx'

const navLinks = [
  { href: '/work',     label: 'Work' },
  { href: '/about',    label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/process',  label: 'Process' },
  { href: '/contact',  label: 'Contact' },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const isLightPage = pathname === '/work'
  const isNavbarLight = isLightPage && !scrolled && !menuOpen

  return (
    <>
      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          menuOpen
            ? 'bg-[#080808] border-b border-[#1F1F1F]'
            : scrolled
              ? 'bg-[#080808]/90 backdrop-blur-md border-b border-[#1F1F1F]/60'
              : 'bg-transparent'
        )}
      >
        <div className="container-site">
          <div className="flex items-center justify-between h-20">

            <Link href="/" className="flex flex-col leading-none group">
              <span
                className={clsx(
                  "text-xl font-light tracking-tight group-hover:text-[#C4A962] transition-colors duration-300",
                  isNavbarLight ? 'text-[#1A1815]' : 'text-[#F0EDE8]'
                )}
                style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}
              >
                Shoaib Khan
              </span>
              <span className={clsx(
                "label-text text-[0.6rem] mt-0.5 transition-colors duration-300",
                isNavbarLight ? 'text-[#6B6560]' : 'text-[#8A8580]'
              )}>
                Visualization Consultant
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    'nav-link transition-colors duration-300',
                    isNavbarLight && 'text-[#6B6560] hover:text-[#1A1815]',
                    pathname === link.href && [
                      'active',
                      isNavbarLight ? '!text-[#1A1815]' : '!text-[#F0EDE8]'
                    ]
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-6">
              <Link href="/contact" className="hidden md:inline-flex btn-primary text-xs py-3 px-6">
                Start a Project
              </Link>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className={clsx(
                  "md:hidden transition-colors p-1",
                  isNavbarLight ? 'text-[#1A1815]' : 'text-[#8A8580] hover:text-[#F0EDE8]'
                )}
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={clsx(
          'fixed inset-0 z-40 bg-[#080808] flex flex-col justify-between transition-all duration-500',
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        <div className="h-20" />
        <nav className="container-site flex flex-col gap-2 py-16">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                'text-[#4A4845] hover:text-[#F0EDE8] transition-colors duration-300 py-2',
                pathname === link.href && '!text-[#C4A962]'
              )}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 5vw, 5rem)',
                fontStyle: 'italic',
                fontWeight: 300,
                transitionDelay: menuOpen ? `${i * 60}ms` : '0ms',
              }}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-10">
            <Link href="/contact" className="btn-primary">Start a Project</Link>
          </div>
        </nav>
        <div className="container-site pb-12">
          <p className="label-text">hello@shoaibkhan.studio</p>
        </div>
      </div>
    </>
  )
}
