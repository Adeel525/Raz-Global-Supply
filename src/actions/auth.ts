"use server"

import { AuthError } from "next-auth"
import { signIn, signOut } from "@/auth"
import { adminAuthConfigured } from "@/lib/admin"

export async function loginAction(formData: FormData): Promise<{ ok: false; message: string } | void> {
  if (!adminAuthConfigured()) {
    return { ok: false, message: "Admin authentication is not configured. Set AUTH_SECRET, ADMIN_EMAIL, and ADMIN_PASSWORD_HASH." }
  }
  try {
    await signIn("credentials", {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      redirectTo: "/admin",
    })
  } catch (error) {
    if (error instanceof AuthError) return { ok: false, message: "Those credentials were not accepted." }
    throw error
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/admin/login" })
}
