"use client"

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { cn } from "cn"

export function PhotoReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true)
      return
    }

    const rect = node.getBoundingClientRect()
    const inView = rect.top < window.innerHeight * 0.94 && rect.bottom > 24

    setReady(true)

    if (inView) {
      const frame = window.requestAnimationFrame(() => setVisible(true))
      return () => window.cancelAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const style: CSSProperties | undefined = delay ? ({ "--photo-delay": `${delay}ms` } as CSSProperties) : undefined

  return (
    <div
      ref={ref}
      className={cn("photo-reveal relative overflow-hidden", ready && "photo-reveal-ready", visible && "is-visible", className)}
      style={style}
    >
      {children}
      <span className="photo-reveal-veil" aria-hidden="true" />
    </div>
  )
}
