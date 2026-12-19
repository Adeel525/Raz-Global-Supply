"use client"

import { Button } from "@/components/ui/button"

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <h1 className="font-heading text-3xl font-bold">Something went wrong.</h1>
      <p className="mt-3 text-sm leading-7">The page could not be completed. No internal detail is shown here.</p>
      <Button variant="gold" className="mt-6" onClick={() => reset()}>Try again</Button>
    </main>
  )
}
