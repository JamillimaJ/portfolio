'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

const BIO =
  'AI Engineer with experience building and shipping production AI systems - multi-phase voice interview agents, RAG pipelines, and agentic LLM workflows. Currently at Betopia Limited (Dhaka) as an AI and Backend Developer, owning full delivery of production-ready, scalable AI solutions from architecture to deployment.'

const LANGUAGES = [
  { name: 'Bengali', level: 'Native' },
  { name: 'English', level: 'Fluent' },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 border-b border-edge/[0.06]"
      aria-labelledby="about-heading"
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
            PROFILE
          </motion.p>
          <motion.h2
            id="about-heading"
            variants={shouldReduceMotion ? {} : item}
            className="font-sans font-bold text-4xl md:text-5xl text-ink tracking-tight mb-10"
          >
            About
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-10 items-start">
            <motion.p
              variants={shouldReduceMotion ? {} : item}
              className="text-ink/70 leading-relaxed text-xl"
            >
              {BIO}
            </motion.p>

            <motion.div
              variants={shouldReduceMotion ? {} : item}
              className="border border-edge/[0.08] p-5"
            >
              <p className="font-mono text-xs text-ink/35 uppercase tracking-[0.2em] mb-4">
                LANGUAGES
              </p>
              <div className="space-y-3">
                {LANGUAGES.map((lang) => (
                  <div key={lang.name} className="flex items-center justify-between">
                    <span className="text-ink text-base font-medium">{lang.name}</span>
                    <span className="font-mono text-xs text-ink/40 border border-edge/[0.08] px-2 py-[3px] leading-none">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
