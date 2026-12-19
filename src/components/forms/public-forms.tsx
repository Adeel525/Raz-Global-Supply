"use client"

import { useRef, useSyncExternalStore } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { submitContact, submitQuote, submitSupplier, type ActionState } from "@/actions/enquiries"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { enquiryTypes } from "@/content/site"
import { contactSchema, quoteSchema, supplierSchema } from "@/lib/validators"

const fieldClass = "h-11 rounded-none bg-white transition-[border-color,box-shadow] duration-300"

function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
}

function useStamp() {
  const startedAt = useRef(0)
  return {
    mark() {
      if (startedAt.current === 0) startedAt.current = Date.now()
    },
    value() {
      return startedAt.current
    },
  }
}

function applyErrors(form: { setError: (name: never, error: { message: string }) => void }, result: ActionState) {
  for (const [key, message] of Object.entries(result.fieldErrors ?? {})) {
    form.setError(key as never, { message })
  }
}

function Honeypot({ register }: { register: (name: "website") => object }) {
  return (
    <div className="absolute -left-[9999px] h-0 overflow-hidden" aria-hidden="true">
      <label>
        Website
        <input tabIndex={-1} autoComplete="off" {...register("website")} />
      </label>
    </div>
  )
}

export function QuoteForm({ defaultType = "wholesale" }: { defaultType?: string }) {
  const hydrated = useHydrated()
  const stamp = useStamp()
  const form = useForm({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      fullName: "",
      businessName: "",
      email: "",
      country: "",
      enquiryType: (["wholesale", "import-export", "sourcing", "ecommerce", "partnership", "other"] as const).includes(defaultType as "wholesale") ? defaultType as "wholesale" : "wholesale",
      requirement: "",
      quantity: "",
      destination: "",
      message: "",
      website: "",
      startedAt: 0,
    },
  })

  return (
    <Form {...form}>
      <form
        className="relative grid gap-5"
        onFocus={() => stamp.mark()}
        onSubmit={form.handleSubmit(async (values) => {
          const payload = { ...values, startedAt: stamp.value() }
          const parsed = quoteSchema.safeParse(payload)
          if (!parsed.success) {
            applyErrors(form, { ok: false, message: "Check the highlighted fields.", fieldErrors: Object.fromEntries(parsed.error.issues.map((issue) => [issue.path.join("."), issue.message])) })
            return
          }
          const result = await submitQuote(parsed.data)
          if (result.ok) {
            toast.success(result.message)
            form.reset()
          } else {
            applyErrors(form, result)
            toast.error(result.message)
          }
        })}
      >
        <Honeypot register={form.register} />
        <div className="grid gap-5 md:grid-cols-2">
          <FormField control={form.control} name="fullName" render={({ field }) => (
            <FormItem><FormLabel>Full name</FormLabel><FormControl><Input className={fieldClass} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="businessName" render={({ field }) => (
            <FormItem><FormLabel>Business name</FormLabel><FormControl><Input className={fieldClass} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="email" render={({ field }) => (
            <FormItem><FormLabel>Business email</FormLabel><FormControl><Input className={fieldClass} type="email" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="country" render={({ field }) => (
            <FormItem><FormLabel>Country or region</FormLabel><FormControl><Input className={fieldClass} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
        </div>
        <FormField control={form.control} name="enquiryType" render={({ field }) => (
          <FormItem>
            <FormLabel>Enquiry type</FormLabel>
            <Select value={field.value} onValueChange={field.onChange}>
              <FormControl><SelectTrigger className="h-11 w-full rounded-none bg-white transition-[border-color,box-shadow] duration-300"><SelectValue /></SelectTrigger></FormControl>
              <SelectContent>
                {enquiryTypes.filter((item) => item.value !== "general").map((item) => (
                  <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="requirement" render={({ field }) => (
          <FormItem><FormLabel>Product or sourcing requirement</FormLabel><FormControl><Textarea className="min-h-28 rounded-none bg-white transition-[border-color,box-shadow] duration-300" {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <div className="grid gap-5 md:grid-cols-2">
          <FormField control={form.control} name="quantity" render={({ field }) => (
            <FormItem><FormLabel>Estimated quantity</FormLabel><FormControl><Input className={fieldClass} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="destination" render={({ field }) => (
            <FormItem><FormLabel>Target delivery destination</FormLabel><FormControl><Input className={fieldClass} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
        </div>
        <FormField control={form.control} name="message" render={({ field }) => (
          <FormItem><FormLabel>Additional details</FormLabel><FormControl><Textarea className="min-h-24 rounded-none bg-white transition-[border-color,box-shadow] duration-300" {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <Button type="submit" variant="gold" disabled={!hydrated || form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Sending" : "Submit quote request"}
        </Button>
      </form>
    </Form>
  )
}

export function SupplierForm() {
  const hydrated = useHydrated()
  const stamp = useStamp()
  const form = useForm({
    resolver: zodResolver(supplierSchema),
    defaultValues: {
      supplierName: "", company: "", country: "", contactPerson: "", email: "", productCategory: "", description: "", additional: "", website: "", startedAt: 0,
    },
  })
  return (
    <Form {...form}>
      <form className="relative grid gap-5" onFocus={() => stamp.mark()} onSubmit={form.handleSubmit(async (values) => {
        const payload = { ...values, startedAt: stamp.value() }
        const parsed = supplierSchema.safeParse(payload)
        if (!parsed.success) {
          applyErrors(form, { ok: false, message: "Check the highlighted fields.", fieldErrors: Object.fromEntries(parsed.error.issues.map((issue) => [issue.path.join("."), issue.message])) })
          return
        }
        const result = await submitSupplier(parsed.data)
        if (result.ok) { toast.success(result.message); form.reset() } else { applyErrors(form, result); toast.error(result.message) }
      })}>
        <Honeypot register={form.register} />
        {([
          ["supplierName", "Supplier name"],
          ["company", "Company name"],
          ["country", "Country"],
          ["contactPerson", "Contact person"],
          ["email", "Business email"],
          ["productCategory", "Product categories"],
        ] as const).map(([name, label]) => (
          <FormField key={name} control={form.control} name={name} render={({ field }) => (
            <FormItem><FormLabel>{label}</FormLabel><FormControl><Input className={fieldClass} type={name === "email" ? "email" : "text"} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
        ))}
        <FormField control={form.control} name="description" render={({ field }) => (
          <FormItem><FormLabel>Product or supply description</FormLabel><FormControl><Textarea className="min-h-28 rounded-none bg-white transition-[border-color,box-shadow] duration-300" {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="additional" render={({ field }) => (
          <FormItem><FormLabel>Additional information</FormLabel><FormControl><Textarea className="min-h-24 rounded-none bg-white transition-[border-color,box-shadow] duration-300" {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <Button type="submit" variant="gold" disabled={!hydrated || form.formState.isSubmitting}>{form.formState.isSubmitting ? "Sending" : "Submit supplier enquiry"}</Button>
      </form>
    </Form>
  )
}

const contactTypes = ["general", "wholesale", "sourcing", "import-export", "partnership", "ecommerce", "other"] as const

export function ContactForm({ defaultType = "general" }: { defaultType?: string }) {
  const hydrated = useHydrated()
  const stamp = useStamp()
  const enquiryType = contactTypes.find((item) => item === defaultType) ?? "general"
  const form = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "", email: "", company: "", enquiryType, message: "", website: "", startedAt: 0,
    },
  })
  return (
    <Form {...form}>
      <form className="relative grid gap-5" onFocus={() => stamp.mark()} onSubmit={form.handleSubmit(async (values) => {
        const payload = { ...values, startedAt: stamp.value() }
        const parsed = contactSchema.safeParse(payload)
        if (!parsed.success) {
          applyErrors(form, { ok: false, message: "Check the highlighted fields.", fieldErrors: Object.fromEntries(parsed.error.issues.map((issue) => [issue.path.join("."), issue.message])) })
          return
        }
        const result = await submitContact(parsed.data)
        if (result.ok) { toast.success(result.message); form.reset() } else { applyErrors(form, result); toast.error(result.message) }
      })}>
        <Honeypot register={form.register} />
        <FormField control={form.control} name="name" render={({ field }) => (
          <FormItem><FormLabel>Your name</FormLabel><FormControl><Input className={fieldClass} {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="email" render={({ field }) => (
          <FormItem><FormLabel>Email</FormLabel><FormControl><Input className={fieldClass} type="email" {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="company" render={({ field }) => (
          <FormItem><FormLabel>Company</FormLabel><FormControl><Input className={fieldClass} {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="enquiryType" render={({ field }) => (
          <FormItem>
            <FormLabel>Enquiry category</FormLabel>
            <Select value={field.value} onValueChange={field.onChange}>
              <FormControl><SelectTrigger className="h-11 w-full rounded-none bg-white transition-[border-color,box-shadow] duration-300"><SelectValue /></SelectTrigger></FormControl>
              <SelectContent>{enquiryTypes.map((item) => <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}</SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="message" render={({ field }) => (
          <FormItem><FormLabel>Message</FormLabel><FormControl><Textarea className="min-h-32 rounded-none bg-white transition-[border-color,box-shadow] duration-300" {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <Button type="submit" variant="gold" disabled={!hydrated || form.formState.isSubmitting}>{form.formState.isSubmitting ? "Sending" : "Send enquiry"}</Button>
      </form>
    </Form>
  )
}
