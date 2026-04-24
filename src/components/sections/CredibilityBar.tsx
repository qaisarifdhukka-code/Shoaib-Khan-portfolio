import { stats, software } from '@/lib/data'
import { FadeIn, SectionLabel } from '@/components/ui'

// Software badge colours keyed by name — uses curated accent colors
const badgeMap: Record<string, { bg: string; text: string }> = {
  '3ds Max':   { bg: '#1A4A6E', text: '#7EC8E3' },
  'V-Ray':     { bg: '#1A3B2E', text: '#6EC994' },
  'AutoCAD':   { bg: '#6E1A1A', text: '#E87C7C' },
  'Corona':    { bg: '#4A2E0A', text: '#E8A84A' },
  'Photoshop': { bg: '#0A1F4A', text: '#7EA8E8' },
  'Lightroom': { bg: '#1A3050', text: '#78B6E8' },
  'SketchUp':  { bg: '#1A3828', text: '#5DD18A' },
  'Lumion':    { bg: '#1A3048', text: '#5FC8D4' },
}

export default function CredibilityBar() {
  return (
    // Light background for contrast after the dark Hero
    <section className="bg-[#F7F4EF] py-16 border-y border-[#E5E0D8]">
      <div className="container-site">

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-[#E5E0D8]">
          {stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 100} className="text-center md:px-8">
              <p className="text-[#1A1815] mb-1"
                style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(2.5rem,4vw,3.5rem)' }}>
                {stat.value}
              </p>
              <p className="label-text text-[0.65rem] text-[#8A7444]">{stat.label}</p>
            </FadeIn>
          ))}
        </div>

      {/* Software arsenal row */}
        <FadeIn delay={400} className="mt-14 pt-10 border-t border-[#E5E0D8]">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-6">
            <SectionLabel label="Technical Arsenal" light />
            <div className="flex flex-wrap items-center gap-6">
              {software.map((s) => (
                <div
                  key={s.name}
                  className="flex items-center gap-3 group bg-white/40 px-3 py-2 border border-[#E5E0D8]"
                >
                  <div className="w-8 h-8 flex items-center justify-center bg-white p-1 rounded-sm">
                    <img 
                      src={s.logo} 
                      alt={s.name} 
                      className="w-full h-full object-contain" 
                    />
                  </div>
                  <span className="text-[0.65rem] font-mono tracking-wider text-[#1A1815]">
                    {s.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  )
}
