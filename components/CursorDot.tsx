'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CursorDot() {
  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)
  const [visible, setVisible] = useState(false)

  const x = useSpring(mouseX, { stiffness: 1200, damping: 80 })
  const y = useSpring(mouseY, { stiffness: 1200, damping: 80 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!visible) setVisible(true)
    }
    const hide = () => setVisible(false)
    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mouseleave', hide, { passive: true })
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseleave', hide)
    }
  }, [mouseX, mouseY, visible])

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
        width: 28,
        height: 28,
        borderRadius: '50%',
        backgroundColor: 'white',
        mixBlendMode: 'difference',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.15 }}
    />
  )
}
