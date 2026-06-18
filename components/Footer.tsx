import { PERSONAL } from '@/lib/data'

export default function Footer() {
  return (
    <footer className="border-t border-edge/[0.06] py-7" role="contentinfo">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-mono text-base text-accent tracking-[0.2em]">JHR</span>
        <span className="font-mono text-sm text-ink/25 text-center">
          Built with Next.js 14 · Framer Motion · Tailwind CSS
        </span>
        <span className="font-mono text-sm text-ink/25">{PERSONAL.location}</span>
      </div>
    </footer>
  )
}
