'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { STACK_GROUPS } from '@/lib/data'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function Stack() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="stack"
      ref={ref}
      className="py-24 border-b border-edge/[0.06]"
      aria-labelledby="stack-heading"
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
            TOOLCHAIN
          </motion.p>
          <motion.h2
            id="stack-heading"
            variants={shouldReduceMotion ? {} : item}
            className="font-sans font-bold text-4xl md:text-5xl text-ink tracking-tight mb-12"
          >
            Stack
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-10">
            {STACK_GROUPS.map((group) => (
              <motion.div key={group.label} variants={shouldReduceMotion ? {} : item}>
                <p className="font-mono text-xs text-ink/35 uppercase tracking-[0.2em] mb-3">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-sm bg-surface border border-edge/[0.08] text-ink/65 px-3 py-1.5 hover:border-accent/35 hover:text-ink transition-colors duration-200 cursor-default leading-none"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
