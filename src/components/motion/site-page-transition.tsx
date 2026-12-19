"use client"

import { ViewTransition, type ReactNode } from "react"

export function SitePageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-crossfade" exit="page-crossfade" update="page-crossfade" default="none">
      {children}
    </ViewTransition>
  )
}
