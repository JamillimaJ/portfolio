'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { RESEARCH } from '@/lib/data'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function Research() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="research"
      ref={ref}
      className="py-24 border-b border-edge/[0.06]"
      aria-labelledby="research-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={shouldReduceMotion ? {} : container}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.p
            variants={shouldReduceMotion ? {} : item}
            className="font-mono text-xs text-accent tracking-[0.25em] uppercase mb-2"
          >
            RESEARCH_LAB
          </motion.p>
          <motion.h2
            id="research-heading"
            variants={shouldReduceMotion ? {} : item}
            className="font-sans font-bold text-4xl md:text-5xl text-ink tracking-tight mb-10"
          >
            Research
          </motion.h2>

          <div className="divide-y divide-edge/[0.06]">
            {RESEARCH.map((entry, i) => (
              <motion.div
                key={entry.title}
                variants={shouldReduceMotion ? {} : item}
                className="py-8 first:pt-0"
              >
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <h3 className="font-sans font-semibold text-ink text-xl">
                    {entry.title}
                  </h3>
                  {entry.role && (
                    <span className="font-mono text-xs text-accent border border-accent/25 px-2 py-[3px] leading-none">
                      {entry.role}
                    </span>
                  )}
                  {entry.status && (
                    <span className="font-mono text-xs text-ink/40 border border-edge/[0.1] px-2 py-[3px] leading-none">
                      {entry.status}
                    </span>
                  )}
                </div>
                <p className="text-lg text-ink/55 leading-relaxed max-w-2xl">
                  {entry.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
