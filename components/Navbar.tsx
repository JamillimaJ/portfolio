'use client'

import { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import ThemeToggle from './ThemeToggle'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#stack', label: 'Stack' },
  { href: '#research', label: 'Research' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'rgb(var(--bg) / 0.9)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px) saturate(1.4)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(14px) saturate(1.4)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgb(var(--edge) / 0.07)'
            : '1px solid transparent',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="#"
            className="font-mono text-base font-medium text-accent tracking-[0.2em] hover:text-accent/75 transition-colors"
            aria-label="Back to top"
          >
            JHR
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="font-mono text-xs text-ink/50 hover:text-ink transition-colors tracking-widest uppercase"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Right: status + theme toggle + hamburger */}
          <div className="flex items-center gap-3">
            <span className="hidden md:flex items-center gap-2 font-mono text-xs text-ink/40 tracking-wide">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent" />
              </span>
              open to work
            </span>

            <ThemeToggle />

            <button
              className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8 cursor-pointer"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span
                className={`block h-px bg-ink/60 transition-all duration-200 origin-center ${
                  menuOpen ? 'rotate-45 translate-y-[7px] w-5' : 'w-5'
                }`}
              />
              <span
                className={`block h-px bg-ink/60 transition-all duration-200 ${
                  menuOpen ? 'opacity-0 w-3' : 'w-4'
                }`}
              />
              <span
                className={`block h-px bg-ink/60 transition-all duration-200 origin-center ${
                  menuOpen ? '-rotate-45 -translate-y-[7px] w-5' : 'w-5'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-bg/97"
            style={{ backdropFilter: 'blur(16px)' }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {NAV_LINKS.map(({ href, label }, i) => (
              <motion.a
                key={href}
                href={href}
                onClick={closeMenu}
                className="font-mono text-2xl tracking-widest text-ink/60 hover:text-accent transition-colors uppercase"
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? {} : { opacity: 0 }}
                transition={{ delay: i * 0.07, duration: 0.3 }}
              >
                {label}
              </motion.a>
            ))}
            <motion.div
              className="flex items-center gap-2 mt-4 font-mono text-xs text-ink/30"
              initial={shouldReduceMotion ? {} : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: NAV_LINKS.length * 0.07 }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent" />
              </span>
              open to work
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
