"use server"

import { getPrisma } from "@/lib/db"
import { sendEmail } from "@/lib/email"
import { allowSubmission, clientIp } from "@/lib/rate-limit"
import { commerceStatus, getSettings } from "@/lib/settings"
import { contactSchema, fieldErrors, quoteSchema, spamReason, supplierSchema } from "@/lib/validators"

export type ActionState = {
  ok: boolean
  message: string
  fieldErrors?: Record<string, string>
}

async function notify(subject: string, text: string): Promise<string> {
  const settings = await getSettings()
  const contact = commerceStatus(settings).contactEmail
  if (!contact || !process.env.EMAIL_FROM_ADDRESS || !process.env.EMAIL_PROVIDER_API_KEY) {
    return "It has been stored for review. Email notification is not configured yet, so no delivery was attempted."
  }
  const result = await sendEmail({ to: contact, subject, text })
  if (result.delivered) return "It has been stored, and the email provider accepted the notification."
  return `It has been stored. ${result.reason ?? "Email delivery was not confirmed."}`
}

async function guard(scope: string, input: { website?: string; startedAt: number }): Promise<ActionState | null> {
  const spam = spamReason(input)
  if (spam === "spam") return { ok: true, message: "Your enquiry has been received." }
  if (spam) return { ok: false, message: "The form could not be submitted. Wait a moment and try again." }
  if (!getPrisma()) {
    return { ok: false, message: "This form can store enquiries once a database is configured. That connection is not available yet." }
  }
  const allowed = await allowSubmission(scope, await clientIp()).catch(() => false)
  if (!allowed) return { ok: false, message: "Too many submissions were received from this network. Try again later." }
  return null
}

export async function submitQuote(input: unknown): Promise<ActionState> {
  const parsed = quoteSchema.safeParse(input)
  if (!parsed.success) return { ok: false, message: "Check the highlighted fields.", fieldErrors: fieldErrors(parsed.error) }
  const blocked = await guard("quote", parsed.data)
  if (blocked) return blocked
  const prisma = getPrisma()
  if (!prisma) return { ok: false, message: "The database is not available." }
  await prisma.quoteRequest.create({
    data: {
      fullName: parsed.data.fullName,
      businessName: parsed.data.businessName,
      email: parsed.data.email,
      country: parsed.data.country,
      enquiryType: parsed.data.enquiryType,
      requirement: parsed.data.requirement,
      quantity: parsed.data.quantity,
      destination: parsed.data.destination,
      message: parsed.data.message || null,
    },
  })
  const note = await notify(
    `Quote request — ${parsed.data.businessName}`,
    `${parsed.data.fullName} (${parsed.data.email}) requested a quote.\n\n${parsed.data.requirement}`,
  )
  return { ok: true, message: `Your quote request has been received. ${note}` }
}

export async function submitSupplier(input: unknown): Promise<ActionState> {
  const parsed = supplierSchema.safeParse(input)
  if (!parsed.success) return { ok: false, message: "Check the highlighted fields.", fieldErrors: fieldErrors(parsed.error) }
  const blocked = await guard("supplier", parsed.data)
  if (blocked) return blocked
  const prisma = getPrisma()
  if (!prisma) return { ok: false, message: "The database is not available." }
  await prisma.supplierInquiry.create({
    data: {
      supplierName: parsed.data.supplierName,
      company: parsed.data.company,
      country: parsed.data.country,
      contactPerson: parsed.data.contactPerson,
      email: parsed.data.email,
      productCategory: parsed.data.productCategory,
      description: parsed.data.description,
      additional: parsed.data.additional || null,
    },
  })
  const note = await notify(
    `Supplier enquiry — ${parsed.data.company}`,
    `${parsed.data.contactPerson} submitted a supplier enquiry for ${parsed.data.productCategory}.`,
  )
  return { ok: true, message: `Your supplier enquiry has been received. ${note}` }
}

export async function submitContact(input: unknown): Promise<ActionState> {
  const parsed = contactSchema.safeParse(input)
  if (!parsed.success) return { ok: false, message: "Check the highlighted fields.", fieldErrors: fieldErrors(parsed.error) }
  const blocked = await guard("contact", parsed.data)
  if (blocked) return blocked
  const prisma = getPrisma()
  if (!prisma) return { ok: false, message: "The database is not available." }
  await prisma.contactInquiry.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company || null,
      enquiryType: parsed.data.enquiryType,
      message: parsed.data.message,
    },
  })
  const note = await notify(`Contact enquiry — ${parsed.data.name}`, parsed.data.message)
  return { ok: true, message: `Your message has been received. ${note}` }
}
