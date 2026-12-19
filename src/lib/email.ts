export type EmailMessage = {
  to: string
  subject: string
  text: string
}

export type EmailResult = {
  delivered: boolean
  reason?: string
}

export function emailConfigurationMessage(): string | null {
  if (!process.env.EMAIL_PROVIDER_API_KEY || !process.env.EMAIL_FROM_ADDRESS || !process.env.CONTACT_TO_EMAIL) {
    return "The enquiry can be stored, but email notification is not configured yet."
  }
  return null
}

export async function sendEmail(message: EmailMessage): Promise<EmailResult> {
  const apiKey = process.env.EMAIL_PROVIDER_API_KEY
  const from = process.env.EMAIL_FROM_ADDRESS
  if (!apiKey || !from || !message.to) {
    return { delivered: false, reason: "Email notification is not configured." }
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [message.to],
        subject: message.subject,
        text: message.text,
      }),
    })

    if (!response.ok) {
      return { delivered: false, reason: "The email provider did not confirm delivery." }
    }
    return { delivered: true }
  } catch {
    return { delivered: false, reason: "The email provider could not be reached." }
  }
}
