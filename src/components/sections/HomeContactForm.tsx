'use client'

// ─────────────────────────────────────────────────────────────────
// NEW FILE: src/components/sections/HomeContactForm.tsx
//
// Add this component to the Home page ABOVE <CTABanner />.
// It's a condensed version of the full Contact page form.
// ─────────────────────────────────────────────────────────────────

import { useState } from 'react'
import { siteConfig } from '@/lib/data'
import { FadeIn, SectionLabel, ArrowRight } from '@/components/ui'

const projectTypes = [
  'Interior Visualization',
  'Exterior Visualization',
  'Walkthrough Animation',
  'Technical Drawing + Render Package',
  'Art Direction & Consultation',
  'Other',
]

const budgetRanges = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $7,500',
  '$7,500 – $15,000',
  '$15,000+',
  'Prefer not to say',
]

const inputClass =
  'w-full bg-[#F0EDE8] border border-[#E5E0D8] text-[#1A1815] font-light text-sm px-4 py-3 focus:outline-none focus:border-[#8A7444] transition-colors placeholder:text-[#8A8580]'

export default function HomeContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    description: '',
  })

  const handle = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <section className="bg-[#F7F4EF] py-24 md:py-32 border-t border-[#E5E0D8]">
      <div className="container-site">

        {/* Section header */}
        <FadeIn className="mb-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
          <div className="space-y-4">
            <SectionLabel number="05" label="Start a Project" />
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: 'clamp(2.5rem,5vw,5.5rem)',
                lineHeight: 0.92,
                letterSpacing: '-0.025em',
              }}
              className="text-[#1A1815]"
            >
              Let&apos;s build<br />something real.
            </h2>
          </div>
          <p
            className="font-light text-[#6B6560] text-sm leading-relaxed"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Whether you have a fully briefed project or just an early concept,
            get in touch. I respond to all enquiries within 24 hours.
          </p>
        </FadeIn>

        {/* Form + sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Form */}
          <FadeIn className="lg:col-span-8">
            {submitted ? (
              <div className="py-16 space-y-6 border border-[#E5E0D8] p-10 bg-[#EDE9E2]">
                <div className="w-8 h-px bg-[#C4A962]" />
                <h3
                  style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(1.5rem,3vw,2.5rem)' }}
                  className="text-[#1A1815]"
                >
                  Message received.
                </h3>
                <p className="font-light text-[#6B6560] text-sm" style={{ fontFamily: 'var(--font-body)' }}>
                  Thank you for reaching out. I&apos;ll review your brief and respond within 24 hours.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Row 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="label-text text-[0.62rem]">Full Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handle}
                      placeholder="Your name"
                      className={inputClass}
                      style={{ fontFamily: 'var(--font-body)' }}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="label-text text-[0.62rem]">Email Address *</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handle}
                      placeholder="hello@yourfirm.com"
                      className={inputClass}
                      style={{ fontFamily: 'var(--font-body)' }}
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="space-y-2">
                  <label className="label-text text-[0.62rem]">Company / Firm Name</label>
                  <input
                    name="company"
                    value={form.company}
                    onChange={handle}
                    placeholder="Your company or firm"
                    className={inputClass}
                    style={{ fontFamily: 'var(--font-body)' }}
                  />
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="label-text text-[0.62rem]">Project Type *</label>
                    <select
                      name="projectType"
                      value={form.projectType}
                      onChange={handle}
                      className={`${inputClass} appearance-none cursor-pointer`}
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      <option value="" disabled>Select a service</option>
                      {projectTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="label-text text-[0.62rem]">Budget Range *</label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handle}
                      className={`${inputClass} appearance-none cursor-pointer`}
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      <option value="" disabled>Select a range</option>
                      {budgetRanges.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 4 */}
                <div className="space-y-2">
                  <label className="label-text text-[0.62rem]">Project Description *</label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handle}
                    rows={5}
                    placeholder="Tell me about your project — what it is, what you need, and when you need it by."
                    className={`${inputClass} resize-none`}
                    style={{ fontFamily: 'var(--font-body)' }}
                  />
                </div>

                {/* Submit */}
                <button
                  onClick={() => setSubmitted(true)}
                  className="btn-primary w-full md:w-auto justify-center"
                >
                  Send Enquiry <ArrowRight size={14} />
                </button>
              </div>
            )}
          </FadeIn>

          {/* Sidebar */}
          <FadeIn delay={200} className="lg:col-span-4 space-y-8">
            <div className="p-6 border border-[#E5E0D8] bg-[#EDE9E2] space-y-5">
              <p className="label-text text-[0.62rem]">Direct Contact</p>
              <div className="space-y-4">
                <div>
                  <p className="label-text text-[0.58rem] text-[#8A7444] mb-1">Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-light text-[#6B6560] hover:text-[#8A7444] transition-colors text-sm"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {siteConfig.email}
                  </a>
                </div>
                <div>
                  <p className="label-text text-[0.58rem] text-[#8A7444] mb-1">WhatsApp</p>
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-light text-[#6B6560] hover:text-[#8A7444] transition-colors text-sm"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {siteConfig.whatsapp}
                  </a>
                </div>
                <div>
                  <p className="label-text text-[0.58rem] text-[#8A7444] mb-1">Based In</p>
                  <p className="font-light text-[#6B6560] text-sm" style={{ fontFamily: 'var(--font-body)' }}>
                    {siteConfig.location}
                  </p>
                  <p className="font-light text-[#8A8580] text-xs mt-0.5" style={{ fontFamily: 'var(--font-body)' }}>
                    Available for international projects
                  </p>
                </div>
              </div>
            </div>

            <p
              className="font-light text-[#6B6560] text-xs leading-relaxed"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              I respond to all enquiries within 24 hours. For urgent projects,
              WhatsApp is the fastest route.
            </p>
          </FadeIn>

        </div>
      </div>
    </section>
  )
}
