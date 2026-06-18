'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { PERSONAL } from '@/lib/data'
import HeroScatter from './HeroScatter'

const WORDS = [
  { initial: 'J', rest: 'amil' },
  { initial: 'H', rest: 'asan' },
  { initial: 'R', rest: 'ahul' },
]

export default function NameHeader() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      className="relative h-screen flex items-center overflow-hidden border-b border-edge/[0.06]"
      aria-label="Introduction"
    >
      {/* Blueprint grid + glow */}
      <div className="absolute inset-0 blueprint-grid pointer-events-none" />
      <div className="absolute inset-0 hero-glow pointer-events-none" />
      <HeroScatter />

      <div className="relative max-w-6xl mx-auto px-6 py-20 w-full text-center">
        {/* Eyebrow */}
        <motion.p
          className="font-mono text-xs text-accent tracking-[0.3em] uppercase mb-5"
          initial={shouldReduceMotion ? {} : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          AI_ENGINEER_001 ·{' '}
          <span className="text-ink/30">DHAKA, BD</span>
        </motion.p>

        {/* Name: initials appear, then each word expands */}
        <h1
          className="font-sans font-bold leading-[0.93] tracking-[-0.03em] mb-5"
          style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)' }}
          aria-label={PERSONAL.name}
        >
          <span aria-hidden="true" className="inline-flex items-baseline justify-center gap-[0.22em]">
            {WORDS.map(({ initial, rest }, i) => (
              <span key={i} className="inline-flex items-baseline">
                {/* Initial letter - fades in first */}
                <motion.span
                  className="text-ink"
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.12, ease: 'easeOut' }}
                >
                  {initial}
                </motion.span>

                {/* Rest of word - expands outward after a pause */}
                <motion.span
                  className="text-ink inline-block overflow-hidden"
                  initial={shouldReduceMotion ? {} : { maxWidth: 0, opacity: 0 }}
                  animate={{ maxWidth: '400px', opacity: 1 }}
                  transition={{
                    maxWidth: { duration: 0.55, delay: 0.85 + i * 0.08, ease: [0.22, 1, 0.36, 1] },
                    opacity:   { duration: 0.15, delay: 0.85 + i * 0.08 },
                  }}
                  style={{ whiteSpace: 'nowrap', verticalAlign: 'baseline' }}
                >
                  {rest}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        {/* Role line - fades in after name is fully revealed */}
        <motion.p
          className="font-mono text-base text-ink/50 tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 1.5 }}
        >
          {PERSONAL.tagline}
        </motion.p>
      </div>
    </section>
  )
}
