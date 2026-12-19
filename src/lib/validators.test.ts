import { describe, expect, it } from "vitest"
import { contactSchema, quoteSchema, spamReason } from "@/lib/validators"

describe("enquiry validation", () => {
  it("rejects an empty quote and an invalid email", () => {
    const result = quoteSchema.safeParse({
      fullName: "",
      businessName: "",
      email: "not-an-email",
      country: "",
      enquiryType: "wholesale",
      requirement: "",
      quantity: "",
      destination: "",
      message: "",
      website: "",
      startedAt: Date.now() - 10_000,
    })
    expect(result.success).toBe(false)
  })

  it("accepts a complete contact enquiry", () => {
    const result = contactSchema.safeParse({
      name: "Amina Rahman",
      email: "amina@example.com",
      company: "Northline Retail",
      enquiryType: "wholesale",
      message: "We would like to discuss a wholesale supply relationship.",
      website: "",
      startedAt: Date.now() - 10_000,
    })
    expect(result.success).toBe(true)
  })

  it("flags honeypots, instant submits, and expired forms", () => {
    const now = 1_700_000_000_000
    expect(spamReason({ website: "http://spam.test", startedAt: now - 10_000 }, now)).toBe("spam")
    expect(spamReason({ website: "", startedAt: now - 500 }, now)).toBe("too-fast")
    expect(spamReason({ website: "", startedAt: now - 10_000 }, now)).toBeNull()
    expect(spamReason({ website: "", startedAt: now - 3 * 60 * 60 * 1000 }, now)).toBe("expired")
  })
})
