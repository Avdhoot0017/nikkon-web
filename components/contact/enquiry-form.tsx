"use client"

import { useActionState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { CheckCircle2, Loader2, Send } from "lucide-react"
import { toast } from "sonner"

import { submitEnquiry } from "@/app/contact/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { enquiryTypes, volumeOptions, type EnquiryInput, type EnquiryState, type EnquiryType } from "@/lib/enquiry"
import { cn } from "@/lib/utils"

type ProductOption = { slug: string; name: string }

const initialState: EnquiryState = { status: "idle" }
const NOT_SURE = "Not sure yet"

function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id} className="text-sm font-semibold text-brand-950">
        {label}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function EnquiryForm({ products }: { products: ProductOption[] }) {
  const searchParams = useSearchParams()
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState)

  const requestedType = searchParams.get("type")
  const requestedProduct = searchParams.get("product")
  const defaultType: EnquiryType = enquiryTypes.some((item) => item.value === requestedType)
    ? (requestedType as EnquiryType)
    : "quote"
  const defaultProduct = products.find((product) => product.slug === requestedProduct)?.name ?? ""

  const value = (key: keyof EnquiryInput, fallback = "") => state.values?.[key] ?? fallback
  const error = (key: keyof EnquiryInput) => state.fieldErrors?.[key]
  const invalid = (key: keyof EnquiryInput) => ({
    "aria-invalid": Boolean(error(key)) || undefined,
    "aria-describedby": error(key) ? `${key}-error` : undefined,
  })

  useEffect(() => {
    if (state.status === "error" && state.message) toast.error(state.message)
  }, [state])

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-brand-100 bg-brand-50/60 px-6 py-16 text-center" role="status">
        <CheckCircle2 className="size-14 text-brand-700" />
        <h3 className="text-2xl font-bold text-brand-950">Enquiry received</h3>
        <p className="max-w-md text-muted-foreground">{state.message}</p>
      </div>
    )
  }

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-semibold text-brand-950">What can we help you with?</legend>
        <RadioGroup
          name="type"
          defaultValue={value("type", defaultType)}
          className="grid grid-cols-2 gap-2 sm:grid-cols-3"
        >
          {enquiryTypes.map((type) => (
            <Label
              key={type.value}
              htmlFor={`type-${type.value}`}
              className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-brand-100 bg-white px-3.5 py-3 text-sm font-medium transition-colors has-data-[state=checked]:border-brand-700 has-data-[state=checked]:bg-brand-50 has-data-[state=checked]:text-brand-800"
            >
              <RadioGroupItem id={`type-${type.value}`} value={type.value} />
              {type.label}
            </Label>
          ))}
        </RadioGroup>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={error("name")}>
          <Input id="name" name="name" autoComplete="name" defaultValue={value("name")} className="h-11" {...invalid("name")} />
        </Field>
        <Field id="company" label="Company" error={error("company")}>
          <Input id="company" name="company" autoComplete="organization" defaultValue={value("company")} className="h-11" {...invalid("company")} />
        </Field>
        <Field id="email" label="Work email" error={error("email")}>
          <Input id="email" name="email" type="email" autoComplete="email" defaultValue={value("email")} className="h-11" {...invalid("email")} />
        </Field>
        <Field id="phone" label="Phone / WhatsApp" error={error("phone")}>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+91" defaultValue={value("phone")} className="h-11" {...invalid("phone")} />
        </Field>
        <Field id="product" label="Product of interest">
          <Select name="product" defaultValue={value("product", defaultProduct) || undefined}>
            <SelectTrigger id="product" className="h-11! w-full">
              <SelectValue placeholder="Select a product" />
            </SelectTrigger>
            <SelectContent>
              {products.map((product) => (
                <SelectItem key={product.slug} value={product.name}>
                  {product.name}
                </SelectItem>
              ))}
              <SelectItem value={NOT_SURE}>{NOT_SURE}</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field id="volume" label="Expected volume">
          <Select name="volume" defaultValue={value("volume") || undefined}>
            <SelectTrigger id="volume" className="h-11! w-full">
              <SelectValue placeholder="Select a range" />
            </SelectTrigger>
            <SelectContent>
              {volumeOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <Field id="message" label="Your requirement" error={error("message")}>
        <Textarea
          id="message"
          name="message"
          rows={5}
          defaultValue={value("message")}
          placeholder="Part / application, key properties, colour, current grade (if any), moulding process…"
          {...invalid("message")}
        />
      </Field>

      {/* Honeypot field — hidden from people, tempting to bots. */}
      <div className="hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">We use your details only to respond to this enquiry.</p>
        <Button type="submit" size="lg" disabled={pending} className="h-12 rounded-full px-7">
          {pending ? <Loader2 className="animate-spin" data-icon="inline-start" /> : <Send data-icon="inline-start" />}
          {pending ? "Sending…" : "Send enquiry"}
        </Button>
      </div>
    </form>
  )
}
