import type { Metadata } from "next"
import { Suspense } from "react"
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react"

import { EnquiryForm } from "@/components/contact/enquiry-form"
import { FaqList } from "@/components/shared/faq-list"
import { JsonLd } from "@/components/shared/json-ld"
import { PageHero } from "@/components/shared/page-hero"
import { SectionHeading } from "@/components/shared/section-heading"
import { Skeleton } from "@/components/ui/skeleton"
import { generalFaqs } from "@/lib/data/faqs"
import { products } from "@/lib/data/products"
import { faqJsonLd } from "@/lib/seo"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Nikkon Polymers in Chakan, Pune for polymer compounds, custom formulations, colour matching, samples and technical support. Call +91 86980 74623.",
  alternates: { canonical: "/contact" },
}

function FormSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-hidden>
      <Skeleton className="h-28 w-full" />
      <div className="grid gap-5 sm:grid-cols-2">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-16" />
        ))}
      </div>
      <Skeleton className="h-32 w-full" />
    </div>
  )
}

export default function ContactPage() {
  const { contact, address } = siteConfig

  const channels = [
    {
      icon: Phone,
      title: "Call us",
      lines: [contact.phones[0].display + " · Sales", contact.officeLinesNote + " · Office"],
      href: contact.phones[0].href,
      action: "Call sales",
    },
    { icon: Mail, title: "Email", lines: [contact.email], href: `mailto:${contact.email}`, action: "Send an email" },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      lines: [contact.whatsapp.display],
      href: contact.whatsapp.href,
      action: "Start a chat",
    },
    { icon: Clock, title: "Working hours", lines: [contact.hours], href: undefined, action: undefined },
  ]

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your next compound."
        description="Tell us about your part, specification or current grade. Our team will come back with a recommendation, a quote or a trial plan."
        image="/images/manufacturing/engineer-shop-floor.webp"
        breadcrumbs={[{ name: "Contact", href: "/contact" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-4">
            {channels.map((channel) => (
              <div key={channel.title} className="flex gap-4 rounded-2xl border border-brand-100 bg-white p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <channel.icon className="size-5" />
                </span>
                <div className="flex flex-col gap-1">
                  <h2 className="text-base font-semibold text-brand-950">{channel.title}</h2>
                  {channel.lines.map((line) => (
                    <p key={line} className="text-sm text-muted-foreground">{line}</p>
                  ))}
                  {channel.href && (
                    <a
                      href={channel.href}
                      target={channel.href.startsWith("http") ? "_blank" : undefined}
                      rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="mt-1 text-sm font-semibold text-brand-700 hover:underline"
                    >
                      {channel.action} →
                    </a>
                  )}
                </div>
              </div>
            ))}
            <div className="flex gap-4 rounded-2xl bg-brand-950 p-5 text-white">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-signal">
                <MapPin className="size-5" />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="text-base font-semibold">Plant & office</h2>
                <address className="text-sm leading-relaxed text-brand-100/80 not-italic">
                  {siteConfig.name}
                  <br />
                  {address.lines.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </address>
                <a href={address.mapsHref} target="_blank" rel="noopener noreferrer" className="mt-1 text-sm font-semibold text-signal hover:underline">
                  Get directions →
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-brand-100 bg-white p-6 shadow-xl shadow-brand-950/5 sm:p-10">
            <div className="mb-8 flex flex-col gap-2">
              <h2 className="text-2xl font-bold text-brand-950 sm:text-3xl">Send us an enquiry</h2>
              <p className="text-sm text-muted-foreground">All fields except product and volume are required.</p>
            </div>
            <Suspense fallback={<FormSkeleton />}>
              <EnquiryForm products={products.map(({ slug, name }) => ({ slug, name }))} />
            </Suspense>
          </div>
        </div>
      </section>

      <section aria-label="Map" className="h-[420px] w-full border-y border-brand-100 bg-brand-50">
        <iframe
          src={address.mapsEmbed}
          title="Map showing Nikkon Polymers in Nighoje, Chakan, Pune"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="size-full grayscale-[30%]"
        />
      </section>

      <section id="faq" className="scroll-mt-24 py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading
            eyebrow="FAQs"
            title="Common questions"
            description="How we work with customers — from first enquiry to regular supply."
          />
          <FaqList faqs={generalFaqs} />
        </div>
        <JsonLd data={faqJsonLd(generalFaqs)} />
      </section>
    </>
  )
}
