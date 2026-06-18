'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { PERSONAL } from '@/lib/data'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

const CONTACT_LINKS = [
  {
    label: 'Email',
    href: `mailto:${PERSONAL.email}`,
    primary: true,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: PERSONAL.linkedin,
    external: true,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: PERSONAL.github,
    external: true,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
]

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="contact"
      ref={ref}
      className="py-24 relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center bottom, rgb(var(--accent) / 0.06) 0%, transparent 70%)' }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          variants={shouldReduceMotion ? {} : container}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.p
            variants={shouldReduceMotion ? {} : item}
            className="font-mono text-xs text-accent tracking-[0.25em] uppercase mb-6"
          >
            COMMS_CHANNEL
          </motion.p>

          <motion.h2
            id="contact-heading"
            variants={shouldReduceMotion ? {} : item}
            className="font-sans font-bold leading-[0.95] tracking-tight mb-4"
            style={{ fontSize: 'clamp(3.5rem, 8vw, 6.5rem)' }}
          >
            <span className="text-ink">Let's build</span>
            <br />
            <span className="text-accent">something real.</span>
          </motion.h2>

          <motion.p
            variants={shouldReduceMotion ? {} : item}
            className="text-ink/55 text-lg max-w-md mb-10 leading-relaxed"
          >
            Available for AI engineering roles, consulting, and production system builds.
            Based in Dhaka - open to remote work globally.
          </motion.p>

          <motion.div variants={shouldReduceMotion ? {} : item} className="flex flex-wrap gap-3">
            {CONTACT_LINKS.map(({ label, href, primary, external, icon }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={[
                  'inline-flex items-center gap-2 px-5 py-2.5 font-mono text-base transition-colors duration-200 cursor-pointer',
                  primary
                    ? 'bg-accent text-bg hover:bg-accent/88'
                    : 'border border-edge/[0.14] text-ink/65 hover:border-accent/35 hover:text-ink',
                ].join(' ')}
              >
                {icon}
                {label}
              </a>
            ))}
          </motion.div>

          <motion.p
            variants={shouldReduceMotion ? {} : item}
            className="font-mono text-sm text-ink/30 mt-10 flex items-center gap-2"
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
            </svg>
            {PERSONAL.location}
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
