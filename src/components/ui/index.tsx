'use client'

import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'

export function FadeIn({
  children,
  className,
  delay = 0,
  direction = 'up',
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'none'
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); obs.disconnect() }
      },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={clsx(className)}
      style={{
        opacity:    visible ? 1 : 0,
        transform:  visible ? 'translateY(0)' : direction === 'up' ? 'translateY(28px)' : 'none',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

export function SectionLabel({
  number,
  label,
  light = false,
}: {
  number?: string
  label: string
  light?: boolean
}) {
  return (
    <div className="flex items-center gap-4">
      {number && (
        // Number is always gold (#C4A962) for visibility on both dark and light backgrounds
        <span className="font-mono text-[0.6rem] tracking-widest text-[#C4A962]">
          {number}
        </span>
      )}
      <span className={clsx('label-text', light && 'text-[#8A7444]')}>{label}</span>
    </div>
  )
}

export function GoldLine({ className }: { className?: string }) {
  return <span className={clsx('gold-line', className)} />
}

export function Tag({ children, light = false }: { children: React.ReactNode, light?: boolean }) {
  return (
    <span className={clsx(
      "inline-block font-mono text-[0.6rem] tracking-widest uppercase border px-2 py-1",
      light ? "text-[#F0EDE8] border-[#F0EDE8]/20" : "text-[#4A4845] border-[#1F1F1F]"
    )}>
      {children}
    </span>
  )
}

export function ArrowRight({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ── Social Icon Components ──────────────────────────────────────────

export function BehanceIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.443 5.35c.639 0 1.23.05 1.77.198.541.099.984.297 1.377.544.394.247.689.594.886 1.04.197.396.295.891.295 1.436 0 .643-.147 1.188-.443 1.634-.295.446-.738.792-1.328 1.089.788.198 1.377.594 1.77 1.188.394.594.591 1.287.591 2.079 0 .594-.099 1.138-.345 1.584-.246.495-.59.891-1.033 1.237-.443.297-.935.544-1.525.693-.59.149-1.18.247-1.82.247H1V5.35h6.443zm-.344 5.54c.492 0 .935-.099 1.23-.346.295-.247.443-.594.443-1.089 0-.297-.049-.544-.148-.742-.099-.198-.247-.346-.443-.445-.196-.099-.393-.148-.639-.198-.246-.05-.49-.05-.738-.05H3.885v2.87h3.214zm.147 5.835c.295 0 .59-.05.836-.099.246-.05.492-.149.689-.297.196-.149.344-.346.491-.544.099-.247.148-.544.148-.891 0-.693-.197-1.188-.59-1.485-.394-.297-.935-.445-1.574-.445H3.885v3.761h3.361zm9.738-1.089c.345.346.886.544 1.574.544.492 0 .935-.124 1.279-.372.344-.247.59-.495.69-.742h2.065c-.345 1.04-.836 1.782-1.525 2.277-.69.445-1.525.693-2.558.693-.689 0-1.328-.099-1.869-.346a4.255 4.255 0 01-1.426-.99 4.366 4.366 0 01-.886-1.534 5.886 5.886 0 01-.295-1.88c0-.693.099-1.337.344-1.93a4.394 4.394 0 01.935-1.534 4.37 4.37 0 011.426-.99c.54-.247 1.18-.346 1.869-.346.738 0 1.426.148 1.967.446.54.297.984.693 1.377 1.188.344.495.59 1.04.738 1.633.148.594.197 1.188.148 1.832H16.64c0 .693.197 1.337.344 1.832v-.48zm2.755-4.7c-.295-.346-.787-.495-1.377-.495-.394 0-.738.099-.984.247a2.01 2.01 0 00-.59.544 1.712 1.712 0 00-.295.643 3.68 3.68 0 00-.099.594h3.853c-.099-.693-.214-1.237-.508-1.534zm-3.214-5.391h4.787v1.188h-4.787V5.545z" />
    </svg>
  )
}

export function ArtStationIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M0 17.723l2.027 3.505h.001a2.424 2.424 0 002.164 1.333h13.457l-2.792-4.838H0zm24 .025c0-.484-.143-.935-.388-1.314L15.728 2.728a2.424 2.424 0 00-2.164-1.333H9.419L21.598 22.18l1.92-3.348a2.44 2.44 0 00.482-1.084zm-11.129-3.462L7.428 4.858l-5.444 9.428h10.887z" />
    </svg>
  )
}

export function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
