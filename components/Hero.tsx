'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { PERSONAL, STATS } from '@/lib/data'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
}

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center pt-16 overflow-hidden"
      aria-label="Introduction"
    >
      {/* Blueprint grid */}
      <div className="absolute inset-0 blueprint-grid pointer-events-none" />

      {/* Hero radial glow */}
      <div className="absolute inset-0 hero-glow pointer-events-none" />

      {/* Scanline accent - top edge */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6 py-24 w-full">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12">
          {/* Left: content */}
          <motion.div
            className="max-w-2xl"
            variants={shouldReduceMotion ? {} : container}
            initial="hidden"
            animate="visible"
          >
            {/* Eyebrow */}
            <motion.p
              variants={shouldReduceMotion ? {} : item}
              className="font-mono text-[11px] text-accent tracking-[0.3em] uppercase mb-6"
            >
              AI_ENGINEER_001 ·{' '}
              <span className="text-ink/30">DHAKA, BD</span>
            </motion.p>

            {/* Name */}
            <motion.h1
              variants={shouldReduceMotion ? {} : item}
              className="font-sans font-bold leading-[0.92] tracking-[-0.03em] mb-6"
              style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)' }}
            >
              <span className="text-ink">Jamil Hasan</span>
              <br />
              <span className="text-accent">Rahul</span>
            </motion.h1>

            {/* Positioning */}
            <motion.p
              variants={shouldReduceMotion ? {} : item}
              className="text-ink/55 text-lg leading-relaxed mb-10 max-w-xl"
            >
              {PERSONAL.positioning}
            </motion.p>

            {/* 3-cell stat bar */}
            <motion.div
              variants={shouldReduceMotion ? {} : item}
              className="inline-grid grid-cols-3 border border-white/[0.08] mb-10"
              role="list"
              aria-label="Key statistics"
            >
              {STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  role="listitem"
                  className={`px-5 py-4 ${
                    i < STATS.length - 1 ? 'border-r border-white/[0.08]' : ''
                  }`}
                >
                  <div className="font-mono text-2xl font-medium text-accent leading-none mb-1">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[9px] text-ink/35 uppercase tracking-[0.18em] whitespace-nowrap">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={shouldReduceMotion ? {} : item}
              className="flex flex-wrap gap-3"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-accent text-bg font-mono text-sm font-medium hover:bg-accent/90 active:bg-accent/80 transition-colors cursor-pointer"
              >
                View Work
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center px-6 py-2.5 border border-white/[0.14] text-ink/60 font-mono text-sm hover:border-accent/35 hover:text-ink/90 transition-colors cursor-pointer"
              >
                Contact
              </a>
            </motion.div>
          </motion.div>

          {/* Right: JHR initials / profile placeholder */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex items-center justify-center shrink-0"
          >
            {/* TODO: Replace with <Image src="/photo.jpg" ... /> when profile photo is available */}
            <div className="relative w-52 h-52 border border-white/[0.08] bg-surface flex items-center justify-center overflow-hidden">
              {/* Corner accents */}
              <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-accent/50" />
              <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-accent/50" />
              <span className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-accent/50" />
              <span className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-accent/50" />

              {/* Scanline overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.012) 3px, rgba(255,255,255,0.012) 4px)',
                }}
              />

              <div className="text-center">
                <div className="font-mono text-5xl font-medium text-accent/80 tracking-[0.12em] leading-none">
                  JHR
                </div>
                <div className="font-mono text-[9px] text-ink/25 tracking-[0.3em] mt-2 uppercase">
                  AI Engineer
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-6 hidden md:flex items-center gap-2"
          initial={shouldReduceMotion ? {} : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <div className="flex flex-col gap-1">
            <span className="block w-px h-8 bg-gradient-to-b from-transparent to-accent/30 mx-auto" />
          </div>
          <span className="font-mono text-[10px] text-ink/25 tracking-widest uppercase">
            Scroll
          </span>
        </motion.div>
      </div>
    </section>
  )
}
