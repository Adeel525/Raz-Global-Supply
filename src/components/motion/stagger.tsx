"use client"

import { Children, type ReactNode } from "react"
import { Reveal } from "@/components/motion/reveal"

export function Stagger({
  children,
  className,
  step = 70,
}: {
  children: ReactNode
  className?: string
  step?: number
}) {
  return (
    <div className={className}>
      {Children.map(children, (child, index) => (
        <Reveal delay={index * step} className="h-full">
          {child}
        </Reveal>
      ))}
    </div>
  )
}
