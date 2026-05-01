'use client'
/**
 * Reveal.tsx — Code Nation shared scroll-reveal wrapper
 * Used on EVERY page (website + LMS). This is the motion standard.
 *
 * Usage:
 *   <Reveal>           → fade up (default)
 *   <Reveal direction="left">  → slide from left
 *   <Reveal direction="right"> → slide from right
 *   <Reveal delay={150}>       → 150ms delay
 */
import { useEffect, useRef, useState, ReactNode, CSSProperties } from 'react'

interface RevealProps {
  children:   ReactNode
  className?: string
  style?:     CSSProperties
  delay?:     number
  direction?: 'up' | 'left' | 'right'
  threshold?: number
  as?:        keyof JSX.IntrinsicElements
}

export function Reveal({
  children,
  className = '',
  style = {},
  delay = 0,
  direction = 'up',
  threshold = 0.1,
}: RevealProps) {
  const ref     = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setShow(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  const baseStyle: CSSProperties = {
    opacity:   show ? 1 : 0,
    transform: show
      ? 'none'
      : direction === 'left'  ? 'translateX(-28px)'
      : direction === 'right' ? 'translateX(28px)'
      : 'translateY(22px)',
    transition: `opacity 0.55s cubic-bezier(0.16,1,0.3,1) ${delay}ms,
                 transform 0.55s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
    willChange: 'transform, opacity',
  }

  return (
    <div ref={ref} className={className} style={{ ...baseStyle, ...style }}>
      {children}
    </div>
  )
}
