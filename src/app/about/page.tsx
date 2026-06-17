import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { stats } from '@/lib/data'
import { FadeIn, SectionLabel, GoldLine, ArrowRight } from '@/components/ui'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Ahmed Sunesara — Interior Designer with 1+ years experience.',
}

const philosophy = [
  { title: 'Precision Before Aesthetics', description: 'A render that looks beautiful but misrepresents the space is a failure. Technical accuracy is the foundation on which visual quality is built.' },
  { title: 'Light is the Medium', description: 'Architecture is not experienced as geometry — it is experienced as light moving through space. Every render begins with a lighting strategy, not a modeling plan.' },
  { title: 'Fewer Projects, Done Better', description: 'I take on a limited number of projects at any time to ensure that each one receives the attention it deserves. Quality over volume — always.' },
  { title: 'The Image Must Work', description: 'Whether closing a sale, securing planning approval, or attracting investors — every deliverable is judged by whether it achieved its purpose.' },
]

const softwareWithLogos = [
  { name: 'AutoCAD',   category: 'Technical', logo: 'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/autocad-icon.png' },
  { name: 'AutoCAD 3D',category: 'Modeling', logo: 'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/autocad-icon.png' },
  { name: 'SketchUp',  category: 'Modeling', logo: 'https://global.discourse-cdn.com/sketchup/original/3X/f/2/f2e7d6a306c9a1e064ca094f916ee8a63d5d5a37.jpeg' },
  { name: 'SketchUp Layout',category: 'Technical', logo: 'https://global.discourse-cdn.com/sketchup/original/3X/f/2/f2e7d6a306c9a1e064ca094f916ee8a63d5d5a37.jpeg' },
  { name: 'V-Ray',     category: 'Rendering', logo: 'https://vectorseek.com/wp-content/uploads/2023/12/Chaos-V-Ray-Icon-Logo-Vector.svg-.png' },
  { name: 'Canva', category: 'Post-Production', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Canva_icon_2021.svg' },
]

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="pt-40 pb-20 bg-[#080808] border-b border-[#1F1F1F]">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
            <FadeIn className="space-y-6">
              <SectionLabel number="—" label="About" />
              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontWeight: 300,
                  fontSize: 'clamp(3.5rem,8vw,8rem)',
                  lineHeight: 0.9,
                  letterSpacing: '-0.03em',
                }}
                className="text-[#F0EDE8]"
              >
                Ahmed<br />Sunesara
              </h1>
            </FadeIn>
            <FadeIn delay={200}>
              <p className="body-text text-base leading-relaxed">
                An interior designer based in Mumbai, Maharashtra, working on residential
                and commercial projects to deliver functional, modern, and luxury 
                interior spaces within budget and timeline constraints.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Photo + Story ── */}
      <section className="section-light">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            <FadeIn className="lg:col-span-2">
              <div className="aspect-[3/4] overflow-hidden bg-[#EDE9E2]">
                <Image
                  src="https://static.vecteezy.com/system/resources/thumbnails/067/451/117/small/avatar-simple-flat-default-user-profile-icon-gender-neutral-person-silhouette-profile-picture-symbol-user-account-dp-sign-best-for-social-media-icons-web-and-app-design-illustration-vector.jpg"
                  alt="Ahmed Sunesara"
                  width={480}
                  height={640}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-6 space-y-2">
                <p className="text-[#1A1815] text-sm" style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
                  Ahmed Sunesara
                </p>
                <p className="text-[#6B6560] text-xs font-light" style={{ fontFamily: 'var(--font-body)' }}>
                  Interior Designer
                </p>
                <p className="label-text text-[0.6rem] text-[#8A7444] mt-3">Mumbai, Maharashtra</p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-2 text-[#8A7444] text-xs tracking-widest uppercase hover:text-[#C4A962] transition-colors"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Download CV <ArrowRight size={11} />
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={200} className="lg:col-span-3 space-y-8">
              <SectionLabel label="The Story" light />
              <GoldLine />
              <div className="space-y-6 font-light text-[#6B6560] leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                <p>I started my journey as an interior designer focused on precision and conceptual clarity. Detail-oriented and creative, I have 1+ years of experience across residential and commercial interior projects.</p>
                <p>My background is rooted in technical drafting and functional space planning. From 2D working drawings to full 3D models, I bring concepts to life to help clients visualise designs before execution.</p>
                <p>Over my time at The Hive Makers, I have managed multiple interior project sites simultaneously, supervising labour teams and coordinating with vendors to maintain quality and timelines.</p>
                <p>What I offer is a holistic approach — balancing functionality, modern luxury aesthetics, and cost efficiency without compromising design quality from concept to final handover.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-[#EDE9E2] py-16 border-y border-[#EDE9E2]">
        <div className="container-site">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x md:divide-[#EDE9E2]">
            {stats.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 100} className="text-center md:px-8">
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontWeight: 300,
                    fontSize: 'clamp(2.5rem,4vw,3.5rem)',
                  }}
                  className="text-[#1A1815] mb-1"
                >
                  {stat.value}
                </p>
                <p className="label-text text-[0.62rem] text-[#8A7444]">{stat.label}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Philosophy ── */}
      <section className="section-light">
        <div className="container-site">
          <FadeIn className="space-y-4 mb-16">
            <SectionLabel label="Design Philosophy" light />
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: 'clamp(1.75rem,3vw,3rem)',
              }}
              className="text-[#1A1815]"
            >
              How I think about work
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#EDE9E2]">
            {philosophy.map((item, i) => (
              <FadeIn key={item.title} delay={i * 100} className="bg-[#F7F4EF] p-8 md:p-10 space-y-4">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[0.6rem] text-[#8A7444] tracking-widest">0{i + 1}</span>
                  <GoldLine />
                </div>
                <h3
                  className="text-[#1A1815] tracking-tight"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-[#6B6560] text-sm leading-relaxed font-light"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {item.description}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Technical Arsenal (with real logos) ── */}
      <section className="section-void">
        <div className="container-site">
          <FadeIn className="space-y-4 mb-16">
            <SectionLabel label="Technical Arsenal" />
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: 'clamp(1.75rem,3vw,3rem)',
              }}
              className="text-[#F0EDE8]"
            >
              Software & Tools
            </h2>
          </FadeIn>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-px bg-[#1F1F1F]">
            {softwareWithLogos.map((s, i) => (
              <FadeIn
                key={s.name}
                delay={i * 60}
                className="bg-[#161616] p-10 flex flex-col items-start gap-4"
              >
                {/* Logo */}
                <div className="w-12 h-12 flex items-center justify-center bg-white p-2 rounded-sm mb-2">
                  <img
                    src={s.logo}
                    alt={s.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                {/* Name + category */}
                <div className="space-y-1">
                  <p
                    className="font-light text-[#F0EDE8] text-sm"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {s.name}
                  </p>
                  <p className="label-text text-[0.58rem] text-[#4A4845]">{s.category}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* ── Education & Background ── */}
          <FadeIn delay={300} className="mt-16 pt-16 border-t border-[#1F1F1F]">
            <SectionLabel label="Education & Background" />
            <div className="mt-8 space-y-0">
              {[
                {
                  year: '2022 – 2024',
                  title: 'Bachelor of Vocation (B.Voc) – Interior Design',
                  sub: 'Aditya College of Architecture, India',
                },
                {
                  year: '2020 – 2022',
                  title: 'Higher Secondary Certificate (HSC)',
                  sub: 'Versova Welfare College of Commerce',
                },
                {
                  year: '2019 – 2020',
                  title: 'Secondary School Certificate (SSC)',
                  sub: 'Children Welfare Centre High School',
                },
              ].map((ed) => (
                <div
                  key={ed.year}
                  className="flex flex-col md:flex-row md:items-start gap-4 md:gap-16 py-6 border-b border-[#1F1F1F]"
                >
                  <span className="font-mono text-[0.6rem] text-[#4A4845] tracking-widest shrink-0 w-28">
                    {ed.year}
                  </span>
                  <div>
                    <p className="font-light text-[#F0EDE8]" style={{ fontFamily: 'var(--font-body)' }}>
                      {ed.title}
                    </p>
                    <p className="font-light text-[#4A4845] text-sm mt-1" style={{ fontFamily: 'var(--font-body)' }}>
                      {ed.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
