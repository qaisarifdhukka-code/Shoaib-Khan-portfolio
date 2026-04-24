'use client'

import { useState } from 'react'
import { siteConfig } from '@/lib/data'
import { FadeIn, SectionLabel, GoldLine, ArrowRight, BehanceIcon, ArtStationIcon, LinkedInIcon } from '@/components/ui'

const projectTypes = ['Interior Visualization', 'Exterior Visualization', 'Walkthrough Animation', 'Technical Drawing + Render Package', 'Art Direction & Consultation', 'Other']
const budgetRanges = ['Under $1,000', '$1,000 – $3,000', '$3,000 – $7,500', '$7,500 – $15,000', '$15,000+', 'Prefer not to say']

const inputClass = "w-full bg-[#161616] border border-[#1F1F1F] text-[#F0EDE8] font-light text-sm px-4 py-3 focus:outline-none focus:border-[#C4A962] transition-colors placeholder:text-[#4A4845]"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', company: '', projectType: '', budget: '', description: '' })

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <>
      <section className="pt-40 pb-20 bg-[#080808] border-b border-[#1F1F1F]">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <FadeIn className="space-y-6">
              <SectionLabel number="—" label="Contact" />
              <h1 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(3rem,7vw,7rem)', lineHeight: 0.95, letterSpacing: '-0.03em' }}
                className="text-[#F0EDE8]">
                Let&apos;s Build<br />Something
              </h1>
            </FadeIn>
            <FadeIn delay={200}>
              <p className="body-text">Whether you have a fully briefed project or just an early concept, get in touch. I respond to all enquiries within 24 hours.</p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="border-t border-[#1F1F1F]">
        <div className="flex flex-col lg:flex-row">
            <FadeIn className="w-full lg:w-3/5 bg-[#F7F4EF] py-24 md:py-32 px-6 md:px-10 lg:px-16 flex justify-end">
              <div className="w-full max-w-3xl">
              {submitted ? (
                <div className="space-y-6 py-16">
                  <span className="gold-line block" />
                  <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.75rem,3vw,3rem)' }}
                    className="text-[#1A1815]">Message received.</h2>
                  <p className="font-light text-[#6B6560] text-sm" style={{ fontFamily: 'var(--font-body)' }}>Thank you for reaching out. I will review your brief and respond within 24 hours.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <SectionLabel label="Project Enquiry" light />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="label-text text-[0.62rem] text-[#8A7444]">Full Name *</label>
                      <input name="name" value={form.name} onChange={handle} placeholder="Your name"
                        className="w-full bg-[#F0EDE8] border border-[#E5E0D8] text-[#1A1815] font-light text-sm px-4 py-3 focus:outline-none focus:border-[#8A7444] transition-colors placeholder:text-[#8A8580]" style={{ fontFamily: 'var(--font-body)' }} />
                    </div>
                    <div className="space-y-2">
                      <label className="label-text text-[0.62rem] text-[#8A7444]">Email Address *</label>
                      <input name="email" type="email" value={form.email} onChange={handle} placeholder="hello@yourfirm.com"
                        className="w-full bg-[#F0EDE8] border border-[#E5E0D8] text-[#1A1815] font-light text-sm px-4 py-3 focus:outline-none focus:border-[#8A7444] transition-colors placeholder:text-[#8A8580]" style={{ fontFamily: 'var(--font-body)' }} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="label-text text-[0.62rem] text-[#8A7444]">Company / Firm Name</label>
                    <input name="company" value={form.company} onChange={handle} placeholder="Your company or firm"
                      className="w-full bg-[#F0EDE8] border border-[#E5E0D8] text-[#1A1815] font-light text-sm px-4 py-3 focus:outline-none focus:border-[#8A7444] transition-colors placeholder:text-[#8A8580]" style={{ fontFamily: 'var(--font-body)' }} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="label-text text-[0.62rem] text-[#8A7444]">Project Type *</label>
                      <select name="projectType" value={form.projectType} onChange={handle}
                        className="w-full bg-[#F0EDE8] border border-[#E5E0D8] text-[#1A1815] font-light text-sm px-4 py-3 focus:outline-none focus:border-[#8A7444] transition-colors placeholder:text-[#8A8580] appearance-none cursor-pointer" style={{ fontFamily: 'var(--font-body)' }}>
                        <option value="" disabled>Select a service</option>
                        {projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="label-text text-[0.62rem] text-[#8A7444]">Budget Range *</label>
                      <select name="budget" value={form.budget} onChange={handle}
                        className="w-full bg-[#F0EDE8] border border-[#E5E0D8] text-[#1A1815] font-light text-sm px-4 py-3 focus:outline-none focus:border-[#8A7444] transition-colors placeholder:text-[#8A8580] appearance-none cursor-pointer" style={{ fontFamily: 'var(--font-body)' }}>
                        <option value="" disabled>Select a range</option>
                        {budgetRanges.map((b) => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="label-text text-[0.62rem] text-[#8A7444]">Project Description *</label>
                    <textarea name="description" value={form.description} onChange={handle} rows={6}
                      placeholder="Tell me about your project — what it is, what you need, and when you need it by."
                      className="w-full bg-[#F0EDE8] border border-[#E5E0D8] text-[#1A1815] font-light text-sm px-4 py-3 focus:outline-none focus:border-[#8A7444] transition-colors placeholder:text-[#8A8580] resize-none" style={{ fontFamily: 'var(--font-body)' }} />
                  </div>
                  <button onClick={() => setSubmitted(true)} className="btn-outline-dark w-full md:w-auto justify-center">
                    Send Enquiry <ArrowRight size={14} />
                  </button>
                </div>
              )}
              </div>
            </FadeIn>

            <FadeIn delay={200} className="w-full lg:w-2/5 bg-[#080808] py-24 md:py-32 px-6 md:px-10 lg:px-16 flex justify-start border-l border-[#1F1F1F]">
              <div className="w-full max-w-sm space-y-10">
                <div className="space-y-6 p-8 bg-[#0D0D0D] border border-[#1F1F1F]">
                <SectionLabel label="Direct Contact" />
                <div className="space-y-4">
                  <div>
                    <p className="label-text text-[0.6rem] mb-1">Email</p>
                    <a href={`mailto:${siteConfig.email}`}
                      className="font-light text-[#8A8580] hover:text-[#C4A962] transition-colors text-sm" style={{ fontFamily: 'var(--font-body)' }}>
                      {siteConfig.email}
                    </a>
                  </div>
                  <div>
                    <p className="label-text text-[0.6rem] mb-1">WhatsApp</p>
                    <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer"
                      className="font-light text-[#8A8580] hover:text-[#C4A962] transition-colors text-sm" style={{ fontFamily: 'var(--font-body)' }}>
                      {siteConfig.whatsapp}
                    </a>
                  </div>
                  <div>
                    <p className="label-text text-[0.6rem] mb-1">Location</p>
                    <p className="font-light text-[#8A8580] text-sm" style={{ fontFamily: 'var(--font-body)' }}>
                      Mumbai, India
                    </p>
                  </div>
                </div>
                </div>

                <div className="space-y-6 p-8 bg-[#0D0D0D] border border-[#1F1F1F]">
                <SectionLabel label="Social Presence" />
                <div className="flex items-center gap-6">
                  <a href={siteConfig.socials.behance} target="_blank" rel="noopener noreferrer"
                    aria-label="Behance"
                    className="text-[#4A4845] hover:text-[#C4A962] transition-colors duration-300">
                    <BehanceIcon size={16} />
                  </a>
                  <a href={siteConfig.socials.artstation} target="_blank" rel="noopener noreferrer"
                    aria-label="ArtStation"
                    className="text-[#4A4845] hover:text-[#C4A962] transition-colors duration-300">
                    <ArtStationIcon size={16} />
                  </a>
                  <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="text-[#4A4845] hover:text-[#C4A962] transition-colors duration-300">
                    <LinkedInIcon size={16} />
                  </a>
                </div>
                </div>
              </div>
            </FadeIn>
          </div>
      </section>
    </>
  )
}
