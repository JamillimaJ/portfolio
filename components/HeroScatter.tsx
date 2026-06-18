'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

// ─── Animated icon components ─────────────────────────────────────────────────

const IconTerminal = ({ hovered }: { hovered: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 17 10 11 4 5" />
    <motion.line
      x1="12" y1="19" x2="20" y2="19"
      animate={hovered ? { opacity: [1, 0, 1, 0, 1] } : { opacity: 1 }}
      transition={hovered
        ? { duration: 0.8, ease: 'linear', repeat: Infinity }
        : { duration: 0.3 }}
    />
  </svg>
)

const IconBrain = ({ hovered }: { hovered: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 18V5" />
    <motion.path
      d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"
      animate={hovered ? { opacity: [1, 0.2, 1] } : { opacity: 1 }}
      transition={hovered ? { duration: 1.4, ease: 'easeInOut', repeat: Infinity } : { duration: 0.3 }}
    />
    <motion.path
      d="M12 5A3 3 0 1 1 17.598 6.5"
      animate={hovered ? { opacity: [0.5, 1, 0.5] } : { opacity: 1 }}
      transition={hovered ? { duration: 1.2, delay: 0.15, ease: 'easeInOut', repeat: Infinity } : { duration: 0.3 }}
    />
    <motion.path
      d="M12 5A3 3 0 1 0 6.402 6.5"
      animate={hovered ? { opacity: [0.5, 1, 0.5] } : { opacity: 1 }}
      transition={hovered ? { duration: 1.2, delay: 0.3, ease: 'easeInOut', repeat: Infinity } : { duration: 0.3 }}
    />
    <path d="M18 18a4 4 0 0 0 2-7.464" />
    <path d="M6 18a4 4 0 0 1-2-7.464" />
    <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" />
    <path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517" />
    <path d="M6.003 5.125a4 4 0 0 0-2.526 5.77" />
  </svg>
)

const IconBot = ({ hovered }: { hovered: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 8V4H8" />
    <rect height="12" rx="2" width="16" x="4" y="8" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <motion.g
      animate={hovered ? { y: [0, 1, 0] } : { y: 0 }}
      transition={hovered
        ? { duration: 0.5, ease: 'easeInOut', repeat: Infinity }
        : { duration: 0.3 }}
    >
      <line x1="9" y1="13" x2="9" y2="15" />
      <line x1="15" y1="13" x2="15" y2="15" />
    </motion.g>
  </svg>
)

const IconCpu = ({ hovered }: { hovered: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <rect height="16" rx="2" width="16" x="4" y="4" />
    <rect height="6" rx="1" width="6" x="9" y="9" />
    <motion.g
      animate={hovered ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
      transition={hovered ? { duration: 0.9, ease: 'easeInOut', repeat: Infinity } : { duration: 0.3 }}
    >
      <path d="M15 2v2" /><path d="M15 20v2" />
      <path d="M9 2v2"  /><path d="M9 20v2"  />
      <path d="M2 15h2" /><path d="M2 9h2"  />
      <path d="M20 15h2"/><path d="M20 9h2" />
    </motion.g>
  </svg>
)

const IconMic = ({ hovered }: { hovered: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <motion.rect
      height="13" width="6" x="9" y="2" rx="3"
      animate={hovered ? { y: [-1, 0, -1] } : { y: 0 }}
      transition={hovered
        ? { duration: 0.5, ease: 'easeInOut', repeat: Infinity }
        : { duration: 0.3 }}
    />
    <path d="M12 19v3" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
  </svg>
)

const IconLayers = ({ hovered }: { hovered: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
    <motion.path
      d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"
      animate={hovered ? { y: [0, 3, 0] } : { y: 0 }}
      transition={hovered ? { duration: 0.35, ease: [0.25, 1, 0.5, 1], repeat: Infinity, repeatDelay: 0.55 } : { duration: 0.3 }}
    />
    <motion.path
      d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"
      animate={hovered ? { y: [0, 6, 0] } : { y: 0 }}
      transition={hovered ? { duration: 0.35, ease: [0.25, 1, 0.5, 1], repeat: Infinity, repeatDelay: 0.55 } : { duration: 0.3 }}
    />
  </svg>
)

const IconZap = ({ hovered }: { hovered: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <motion.path
      d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"
      animate={hovered ? { scale: [1, 1.08, 0.94, 1.04, 1] } : { scale: 1 }}
      transition={hovered ? { duration: 0.5, ease: 'easeInOut', repeat: Infinity } : { duration: 0.3 }}
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
    />
  </svg>
)

const IconSparkles = ({ hovered }: { hovered: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <motion.path
      d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"
      animate={hovered ? { rotate: [0, 15, 0] } : { rotate: 0 }}
      transition={hovered ? { duration: 0.9, ease: 'easeInOut', repeat: Infinity } : { duration: 0.3 }}
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
    />
    <motion.g
      animate={hovered ? { scale: [1, 1.6, 1] } : { scale: 1 }}
      transition={hovered ? { duration: 0.6, delay: 0.1, ease: 'easeInOut', repeat: Infinity } : { duration: 0.3 }}
      style={{ transformOrigin: '20px 5px' }}
    >
      <path d="M20 3v4" /><path d="M22 5h-4" />
    </motion.g>
    <motion.g
      animate={hovered ? { scale: [1, 1.6, 1] } : { scale: 1 }}
      transition={hovered ? { duration: 0.6, delay: 0.22, ease: 'easeInOut', repeat: Infinity } : { duration: 0.3 }}
      style={{ transformOrigin: '4px 18px' }}
    >
      <path d="M4 17v2" /><path d="M5 18H3" />
    </motion.g>
  </svg>
)

// ─── Scatter config ───────────────────────────────────────────────────────────

type IconComponent = (props: { hovered: boolean }) => JSX.Element

interface ScatterEntry {
  Icon: IconComponent
  size: number
  pos: Record<string, string>
  float: { y: number[]; rotate: number[]; dur: number; delay: number }
  opacity: number
}

const SCATTER: ScatterEntry[] = [
  { Icon: IconTerminal, size: 118, pos: { left: '2.5%', top: '10%'     }, float: { y: [-8,  6, -8], rotate: [-4,  2, -4], dur: 5.2, delay: 0   }, opacity: 0.07  },
  { Icon: IconMic,      size: 92,  pos: { left: '6%',   top: '60%'     }, float: { y: [-5,  9, -5], rotate: [ 2, -3,  2], dur: 6.0, delay: 0.8 }, opacity: 0.055 },
  { Icon: IconZap,      size: 130, pos: { left: '13%',  bottom: '5%'   }, float: { y: [-6,  7, -6], rotate: [-2,  4, -2], dur: 4.8, delay: 1.4 }, opacity: 0.065 },
  { Icon: IconSparkles, size: 115, pos: { right: '4%',  top: '7%'      }, float: { y: [-7,  5, -7], rotate: [ 3, -2,  3], dur: 5.6, delay: 0.4 }, opacity: 0.07  },
  { Icon: IconBrain,    size: 105, pos: { right: '9%',  top: '44%'     }, float: { y: [-5,  9, -5], rotate: [-3,  3, -3], dur: 6.4, delay: 1.1 }, opacity: 0.06  },
  { Icon: IconBot,      size: 98,  pos: { right: '3%',  bottom: '10%'  }, float: { y: [-9,  4, -9], rotate: [ 2, -4,  2], dur: 5.0, delay: 0.6 }, opacity: 0.06  },
  { Icon: IconLayers,   size: 108, pos: { right: '23%', bottom: '3%'   }, float: { y: [-4,  7, -4], rotate: [-3,  2, -3], dur: 5.8, delay: 1.8 }, opacity: 0.055 },
  { Icon: IconCpu,      size: 120, pos: { left: '23%',  top: '3%'      }, float: { y: [-6,  6, -6], rotate: [ 1, -3,  1], dur: 6.2, delay: 0.2 }, opacity: 0.065 },
]

// ─── Per-icon wrapper that owns hover state ───────────────────────────────────

function ScatterIcon({ Icon, size, pos, float, opacity }: ScatterEntry) {
  const shouldReduceMotion = useReducedMotion()
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className="absolute"
      style={{ ...pos, width: size, height: size, color: 'rgb(var(--ink))', opacity, cursor: 'default' }}
      animate={shouldReduceMotion ? {} : { y: float.y, rotate: float.rotate }}
      transition={{ duration: float.dur, delay: float.delay, repeat: Infinity, ease: 'easeInOut' }}
      onHoverStart={() => { if (!shouldReduceMotion) setHovered(true) }}
      onHoverEnd={() => setHovered(false)}
      whileHover={{
        opacity: 0.35,
        scale: 1.18,
        color: 'rgb(var(--accent))',
        transition: { type: 'spring', stiffness: 280, damping: 18 },
      }}
    >
      <Icon hovered={hovered} />
    </motion.div>
  )
}

// ─── Export ───────────────────────────────────────────────────────────────────

export default function HeroScatter() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {SCATTER.map((entry, i) => (
        <ScatterIcon key={i} {...entry} />
      ))}
    </div>
  )
}
