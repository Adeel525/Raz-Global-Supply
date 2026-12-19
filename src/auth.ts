import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  session: { strategy: "jwt", maxAge: 60 * 60 * 8 },
  pages: { signIn: "/admin/login" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const email = process.env.ADMIN_EMAIL
        const hash = process.env.ADMIN_PASSWORD_HASH
        const submittedEmail = typeof credentials?.email === "string" ? credentials.email : ""
        const submittedPassword = typeof credentials?.password === "string" ? credentials.password : ""
        if (!email || !hash || submittedEmail.toLowerCase() !== email.toLowerCase()) return null
        const matches = await bcrypt.compare(submittedPassword, hash)
        if (!matches) return null
        return { id: "admin", email, name: "Administrator" }
      },
    }),
  ],
  callbacks: {
    authorized({ auth: session, request }) {
      const pathname = request.nextUrl.pathname
      if (pathname.startsWith("/admin/login")) return true
      if (pathname.startsWith("/admin")) return Boolean(session?.user?.email)
      return true
    },
  },
})
