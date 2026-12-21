"use server"

import { enquirySchema, enquiryTypes, type EnquiryInput, type EnquiryState } from "@/lib/enquiry"
import { siteConfig } from "@/lib/site"

function formatEnquiry(data: EnquiryInput) {
  const type = enquiryTypes.find((item) => item.value === data.type)?.label ?? data.type
  return [
    `Enquiry type: ${type}`,
    `Name: ${data.name}`,
    `Company: ${data.company}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Product: ${data.product || "—"}`,
    `Volume: ${data.volume || "—"}`,
    "",
    data.message,
  ].join("\n")
}

/** Sends the enquiry through Resend's HTTP API. Returns false when email isn't configured. */
async function deliver(data: EnquiryInput) {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.ENQUIRY_TO_EMAIL
  const from = process.env.ENQUIRY_FROM_EMAIL
  if (!apiKey || !to || !from) return false

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((address) => address.trim()),
      reply_to: data.email,
      subject: `Website enquiry (${data.type}) — ${data.company}`,
      text: formatEnquiry(data),
    }),
  })
  if (!response.ok) throw new Error(`Email delivery failed with status ${response.status}`)
  return true
}

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Honeypot: real visitors never see or fill this field.
  if (formData.get("website")) return { status: "success", message: "Thank you — we'll be in touch shortly." }

  const values = Object.fromEntries(
    [...formData.entries()].filter(([key, value]) => !key.startsWith("$") && typeof value === "string")
  ) as EnquiryState["values"]
  const parsed = enquirySchema.safeParse(values)
  if (!parsed.success) {
    const fieldErrors: EnquiryState["fieldErrors"] = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof EnquiryInput
      fieldErrors[key] ??= issue.message
    }
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values }
  }

  const fallback = `Please email us at ${siteConfig.contact.email} or call ${siteConfig.contact.phones[0].display}.`

  try {
    const delivered = await deliver(parsed.data)
    if (!delivered) {
      if (process.env.NODE_ENV !== "production") {
        console.info("[enquiry] Email not configured — enquiry received:\n" + formatEnquiry(parsed.data))
        return { status: "success", message: "Thank you — your enquiry has been received (development mode)." }
      }
      console.error("[enquiry] RESEND_API_KEY / ENQUIRY_TO_EMAIL / ENQUIRY_FROM_EMAIL are not set")
      return { status: "error", message: `We couldn't send your enquiry online. ${fallback}`, values }
    }
  } catch (error) {
    console.error("[enquiry]", error)
    return { status: "error", message: `Something went wrong while sending your enquiry. ${fallback}`, values }
  }

  return {
    status: "success",
    message: `Thank you, ${parsed.data.name.split(" ")[0]}. Your enquiry has reached our team and we'll get back to you shortly.`,
  }
}
