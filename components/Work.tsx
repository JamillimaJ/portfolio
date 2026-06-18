'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { PROJECTS } from '@/lib/data'
import ProjectCard from './ProjectCard'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function Work() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  const productionProjects = PROJECTS.filter((p) => p.status === 'Production')
  const otherProjects = PROJECTS.filter((p) => p.status !== 'Production')

  return (
    <section
      id="work"
      ref={ref}
      className="py-24 border-b border-edge/[0.06]"
      aria-labelledby="work-heading"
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
            SYSTEMS_SHIPPED
          </motion.p>
          <motion.h2
            id="work-heading"
            variants={shouldReduceMotion ? {} : item}
            className="font-sans font-bold text-4xl md:text-5xl text-ink tracking-tight mb-2"
          >
            Selected Work
          </motion.h2>
          <motion.p
            variants={shouldReduceMotion ? {} : item}
            className="font-mono text-sm text-ink/35 mb-12"
          >
            Production systems · Betopia Limited + independent projects
          </motion.p>

          <motion.div
            variants={shouldReduceMotion ? {} : container}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4"
          >
            {productionProjects.map((p) => (
              <motion.div key={p.id} variants={shouldReduceMotion ? {} : item}>
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </motion.div>

          {otherProjects.length > 0 && (
            <>
              <motion.p
                variants={shouldReduceMotion ? {} : item}
                className="font-mono text-xs text-ink/25 uppercase tracking-[0.2em] my-6"
              >
                OTHER_PROJECTS
              </motion.p>
              <motion.div
                variants={shouldReduceMotion ? {} : container}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {otherProjects.map((p) => (
                  <motion.div key={p.id} variants={shouldReduceMotion ? {} : item}>
                    <ProjectCard project={p} />
                  </motion.div>
                ))}
              </motion.div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  )
}
