import { z } from "zod"

export const enquiryTypes = [
  { value: "quote", label: "Request a quote" },
  { value: "sample", label: "Request a sample" },
  { value: "technical", label: "Technical query / TDS" },
  { value: "visit", label: "Plant visit" },
  { value: "other", label: "Something else" },
] as const

export type EnquiryType = (typeof enquiryTypes)[number]["value"]

export const volumeOptions = ["Trial / sample only", "Up to 5 MT / month", "5–25 MT / month", "25–100 MT / month", "100+ MT / month"]

export const enquirySchema = z.object({
  type: z.enum(enquiryTypes.map((item) => item.value) as [EnquiryType, ...EnquiryType[]]),
  name: z.string().trim().min(2, "Please enter your name"),
  company: z.string().trim().min(2, "Please enter your company name"),
  email: z.email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{7,16}$/, "Please enter a valid phone number"),
  product: z.string().trim().optional(),
  volume: z.string().trim().optional(),
  message: z.string().trim().min(10, "Please tell us a little more (at least 10 characters)").max(3000),
})

export type EnquiryInput = z.infer<typeof enquirySchema>

export type EnquiryState = {
  status: "idle" | "success" | "error"
  message?: string
  fieldErrors?: Partial<Record<keyof EnquiryInput, string>>
  /** Submitted values, returned on error so React's form reset doesn't wipe the visitor's input. */
  values?: Partial<Record<keyof EnquiryInput, string>>
}
