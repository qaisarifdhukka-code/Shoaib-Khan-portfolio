'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from '@/components/ui'
import { useRef } from 'react'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  
  // Parallax effects for a premium feel
  const y1 = useTransform(scrollY, [0, 500], [0, -50])
  const y2 = useTransform(scrollY, [0, 500], [0, 50])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0A0A0A] pt-32 pb-20"
    >
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#C4A962]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-[#C4A962]/5 rounded-full blur-[100px]" />
      </div>

      <div className="container-site relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left: Content */}
          <div className="lg:col-span-7 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-4 mb-8">
                <span className="w-8 h-px bg-[#C4A962]" />
                <span className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-[#8A7444]">
                  Visualization Studio
                </span>
              </div>

              <h1
                className="text-[#F0EDE8] mb-8 leading-[0.9] tracking-[-0.03em]"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontWeight: 300,
                  fontSize: 'clamp(3.5rem, 9vw, 8rem)',
                }}
              >
                Architecture
                <br />
                <span className="text-[#6B6560]">rendered</span>
                <br />
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 1 }}
                  className="text-white"
                >
                  precisely.
                </motion.span>
              </h1>

              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="body-text text-base md:text-lg max-w-lg mb-10 text-[#8A8580] leading-relaxed"
              >
                Transforming complex architectural blueprints into high-fidelity, 
                photorealistic 3D experiences that bridge the gap between vision and reality.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex flex-wrap gap-5"
              >
                <Link href="/work" className="btn-primary px-8 py-4 group">
                  Explore Work 
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  >
                    <ArrowRight size={16} />
                  </motion.span>
                </Link>
                <Link href="/contact" className="btn-outline px-8 py-4">
                  Discuss a Project
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Right: Floating Visual */}
          <div className="lg:col-span-5 xl:col-span-6 relative mt-12 lg:mt-0">
            <motion.div
              style={{ y: y1 }}
              className="relative aspect-[4/5] md:aspect-square lg:aspect-[3/4] xl:aspect-square max-w-[540px] ml-auto group"
            >
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border border-[#C4A962]/10 pointer-events-none translate-x-4 translate-y-4 transition-transform duration-700 group-hover:translate-x-2 group-hover:translate-y-2" />
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-full w-full overflow-hidden shadow-2xl"
              >
                <Image
                  src="/projects/amit/1.jpg"
                  alt="Featured architectural visualization"
                  fill priority
                  className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                />
                {/* Subtle Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0A0A0A]/40 via-transparent to-transparent opacity-60" />
              </motion.div>

              {/* Floating Meta Tag */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute -bottom-6 -left-6 bg-[#161616] p-5 border border-[#1F1F1F] shadow-xl hidden md:block"
              >
                <p className="font-mono text-[0.6rem] tracking-[0.15em] text-[#8A7444] mb-1 uppercase">Featured Study</p>
                <p className="text-[#F0EDE8] text-sm italic font-light" style={{ fontFamily: 'var(--font-display)' }}>AMIT Residency, 2024</p>
              </motion.div>
            </motion.div>

            {/* Background floating element */}
            <motion.div 
              style={{ y: y2 }}
              className="absolute -top-12 -right-12 w-32 h-32 border border-[#C4A962]/5 rounded-full pointer-events-none"
            />
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="label-text text-[0.55rem] tracking-[0.3em] text-[#4A4845] uppercase">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-[#C4A962]/40 via-[#C4A962]/10 to-transparent" />
      </motion.div>
    </section>
  )
}

