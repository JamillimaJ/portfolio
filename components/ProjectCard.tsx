'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { Project, ArchNode } from '@/lib/data'

const STATUS_STYLES: Record<Project['status'], string> = {
  Production:
    'text-emerald-700 dark:text-emerald-400 border-emerald-700/25 dark:border-emerald-400/20 bg-emerald-700/6 dark:bg-emerald-400/5',
  'Open Source':
    'text-sky-700 dark:text-sky-400 border-sky-700/25 dark:border-sky-400/20 bg-sky-700/6 dark:bg-sky-400/5',
  'In Progress':
    'text-accent border-accent/30 bg-accent/6',
}

// ─── Arch Flow Bar ────────────────────────────────────────────────────────────

function ArchFlowBar({ nodes }: { nodes: ArchNode[] }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      className="flex items-center flex-wrap gap-y-2 my-4"
      role="list"
      aria-label="System architecture pipeline"
    >
      {nodes.map((node, i) => (
        <div key={`${node.label}-${i}`} className="flex items-center gap-1" role="listitem">
          <motion.span
            className={[
              'font-mono text-xs px-2 py-[4px] tracking-wide leading-none',
              node.entry
                ? 'bg-accent text-bg font-medium'
                : 'bg-bg border border-edge/[0.10] text-ink/45',
            ].join(' ')}
            initial={shouldReduceMotion ? {} : { opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.08, duration: 0.25, ease: 'easeOut' }}
          >
            {node.label}
          </motion.span>

          {i < nodes.length - 1 && (
            <motion.span
              className="font-mono text-sm text-ink/25 select-none mx-0.5"
              initial={shouldReduceMotion ? {} : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08 + 0.12, duration: 0.2 }}
              aria-hidden="true"
            >
              →
            </motion.span>
          )}
        </div>
      ))}
    </div>
  )
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

export default function ProjectCard({ project }: { project: Project }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      className="group relative bg-surface border border-edge/[0.08] p-6 flex flex-col h-full overflow-hidden cursor-default"
      whileHover={shouldReduceMotion ? {} : { borderColor: 'rgb(var(--accent) / 0.35)' }}
      transition={{ duration: 0.18 }}
      aria-label={`${project.name} - ${project.domain} project`}
    >
      {/* Top accent line on hover */}
      <div className="absolute top-0 left-0 right-0 h-px bg-accent/0 group-hover:bg-accent/30 transition-colors duration-300" />

      {/* Eyebrow */}
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-xs text-ink/40 uppercase tracking-[0.18em]">
          {project.domain}
        </span>
        <span className={`font-mono text-xs border px-2 py-[3px] leading-none ${STATUS_STYLES[project.status]}`}>
          {project.status}
        </span>
      </div>

      {/* Name */}
      <h3 className="font-sans font-semibold text-xl text-ink leading-snug mb-2">
        {project.name}
        {project.company && (
          <span className="font-mono text-xs text-ink/25 font-normal ml-2">
            @ {project.company}
          </span>
        )}
      </h3>

      {/* Description */}
      <p className="text-ink/60 text-base leading-relaxed flex-1">
        {project.description}
      </p>

      {/* Arch Flow Bar */}
      <ArchFlowBar nodes={project.arch} />

      {/* Footer */}
      <div className="flex items-end justify-between gap-3 mt-1">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-xs bg-bg border border-edge/[0.07] text-ink/40 px-2 py-[3px] leading-none"
            >
              {t}
            </span>
          ))}
        </div>

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.name} on GitHub`}
            className="shrink-0 text-ink/30 hover:text-accent transition-colors cursor-pointer ml-1"
          >
            <GitHubIcon />
          </a>
        )}
      </div>
    </motion.article>
  )
}
