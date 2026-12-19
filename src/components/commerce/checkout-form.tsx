"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { placeOrder } from "@/actions/checkout"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { checkoutSchema } from "@/lib/validators"

const fieldClass = "h-11 rounded-none bg-white"
const addressFields = [
  ["line1", "Address line 1"],
  ["line2", "Address line 2"],
  ["city", "City"],
  ["region", "Region"],
  ["postalCode", "Postal code"],
  ["country", "Country"],
] as const

export function CheckoutForm({ disabledReason }: { disabledReason?: string }) {
  const [pending, setPending] = useState(false)
  const [sameAddress, setSameAddress] = useState(true)
  const form = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      sameAddress: true,
      billing: { line1: "", line2: "", city: "", region: "", postalCode: "", country: "" },
      shipping: { line1: "", line2: "", city: "", region: "", postalCode: "", country: "" },
    },
  })
  return (
    <Form {...form}>
      <form className="grid gap-5" onSubmit={form.handleSubmit(async (values) => {
        const payload = values.sameAddress ? { ...values, shipping: values.billing } : values
        setPending(true)
        const result = await placeOrder(payload)
        setPending(false)
        if (!result.ok) {
          toast.error(result.message)
          for (const [key, message] of Object.entries(result.fieldErrors ?? {})) form.setError(key as never, { message })
          return
        }
        if (result.url) window.location.assign(result.url)
      })}>
        <FormField control={form.control} name="name" render={({ field }) => (
          <FormItem><FormLabel>Customer name</FormLabel><FormControl><Input className={fieldClass} {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="email" render={({ field }) => (
          <FormItem><FormLabel>Email</FormLabel><FormControl><Input className={fieldClass} type="email" {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="company" render={({ field }) => (
          <FormItem><FormLabel>Company</FormLabel><FormControl><Input className={fieldClass} {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <fieldset className="grid gap-4">
          <legend className="font-heading text-lg font-bold">Billing address</legend>
          {addressFields.map(([name, label]) => (
            <FormField key={name} control={form.control} name={`billing.${name}`} render={({ field }) => (
              <FormItem><FormLabel>{label}</FormLabel><FormControl><Input className={fieldClass} {...field} /></FormControl><FormMessage /></FormItem>
            )} />
          ))}
        </fieldset>
        <FormField control={form.control} name="sameAddress" render={({ field }) => (
          <FormItem className="flex items-center gap-3">
            <FormControl>
              <Checkbox checked={field.value} onCheckedChange={(checked) => { const next = checked === true; field.onChange(next); setSameAddress(next) }} />
            </FormControl>
            <FormLabel>Shipping address is the same as billing</FormLabel>
          </FormItem>
        )} />
        {sameAddress ? null : (
          <fieldset className="grid gap-4">
            <legend className="font-heading text-lg font-bold">Shipping address</legend>
            {addressFields.map(([name, label]) => (
              <FormField key={name} control={form.control} name={`shipping.${name}`} render={({ field }) => (
                <FormItem><FormLabel>{label}</FormLabel><FormControl><Input className={fieldClass} {...field} /></FormControl><FormMessage /></FormItem>
              )} />
            ))}
          </fieldset>
        )}
        {disabledReason ? <p className="text-sm leading-7 text-[#5c6874]" role="status">{disabledReason}</p> : null}
        <Button type="submit" variant="gold" disabled={pending || Boolean(disabledReason)}>
          {pending ? "Contacting payment provider" : "Continue to payment"}
        </Button>
      </form>
    </Form>
  )
}
