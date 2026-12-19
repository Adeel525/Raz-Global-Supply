"use client"

import { useState } from "react"
import { loginAction } from "@/actions/auth"
import { Logo } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LoginPage() {
  const [message, setMessage] = useState("")
  const [pending, setPending] = useState(false)
  return (
    <main className="grid min-h-screen place-items-center bg-navy px-6 text-white">
      <form
        className="w-full max-w-md bg-[#0c2035] p-8"
        onSubmit={async (event) => {
          event.preventDefault()
          setPending(true)
          const result = await loginAction(new FormData(event.currentTarget))
          setPending(false)
          if (result && !result.ok) setMessage(result.message)
        }}
      >
        <Logo />
        <h1 className="mt-8 font-heading text-3xl font-bold">Admin sign in</h1>
        <p className="mt-3 text-sm leading-6 text-[#c5ced6]">This area is private. Access depends on the administrator credentials in the environment, not on a password stored in the website.</p>
        <div className="mt-6 grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" autoComplete="username" required className="h-11 rounded-none bg-white text-ink" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" autoComplete="current-password" required className="h-11 rounded-none bg-white text-ink" />
          </div>
        </div>
        {message ? <p className="mt-4 text-sm" role="alert">{message}</p> : null}
        <Button type="submit" variant="gold" className="mt-6" disabled={pending}>{pending ? "Checking" : "Sign in"}</Button>
      </form>
    </main>
  )
}
