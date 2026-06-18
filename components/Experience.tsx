'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { EXPERIENCE } from '@/lib/data'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function Experience() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="experience"
      ref={ref}
      className="py-24 border-b border-edge/[0.06]"
      aria-labelledby="experience-heading"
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
            CAREER_PATH
          </motion.p>
          <motion.h2
            id="experience-heading"
            variants={shouldReduceMotion ? {} : item}
            className="font-sans font-bold text-4xl md:text-5xl text-ink tracking-tight mb-12"
          >
            Experience
          </motion.h2>

          <div className="divide-y divide-edge/[0.06]">
            {EXPERIENCE.map((exp) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                variants={shouldReduceMotion ? {} : item}
                className="py-8 first:pt-0"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-5">
                  <div>
                    <h3 className="font-sans font-semibold text-ink text-2xl leading-snug">
                      {exp.company}
                    </h3>
                    <p className="font-mono text-lg text-ink/50 mt-0.5">{exp.role}</p>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="font-mono text-sm text-ink/40">{exp.period}</span>
                    {exp.current && (
                      <span className="font-mono text-xs text-accent border border-accent/30 bg-accent/8 px-2 py-[3px] leading-none">
                        current
                      </span>
                    )}
                  </div>
                </div>

                <ul className="space-y-2.5" role="list">
                  {exp.bullets.map((bullet, bi) => (
                    <li key={bi} className="flex gap-3 text-lg text-ink/60 leading-relaxed">
                      <span className="font-mono text-accent/50 shrink-0 mt-[2px] select-none" aria-hidden="true">›</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
