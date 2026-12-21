import Link from "next/link"
import { ArrowUpRight, FlaskConical, MessagesSquare, Package, Receipt } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"

const routes = [
  {
    title: "Request a quote",
    description: "Share the polymer, grade or part and your monthly volume.",
    href: "/contact?type=quote",
    icon: Receipt,
  },
  {
    title: "Request a sample",
    description: "Get a trial lot to validate on your own tool and press.",
    href: "/contact?type=sample",
    icon: Package,
  },
  {
    title: "Ask a technical question",
    description: "Material selection, substitution or a moulding issue — talk to our team.",
    href: "/contact?type=technical",
    icon: FlaskConical,
  },
  {
    title: "Visit our plant",
    description: "See our compounding lines and lab in Chakan, Pune.",
    href: "/contact?type=visit",
    icon: MessagesSquare,
  },
]

/** "How can we help?" panel that routes visitors to a pre-selected enquiry type. */
export function EnquiryRouter() {
  return (
    <section className="relative overflow-hidden bg-brand-50/60 py-20 sm:py-28">
      <div className="bg-grid-light absolute inset-0" aria-hidden />
      <div className="container-site relative flex flex-col gap-12">
        <SectionHeading
          align="center"
          eyebrow="Get started"
          title="How can we help you today?"
          description="Choose what you need and we'll route your enquiry straight to the right person in our team."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((route, index) => (
            <Reveal key={route.href} delay={index * 0.08}>
              <Link
                href={route.href}
                className="group flex h-full flex-col gap-6 rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-700 hover:shadow-xl hover:shadow-brand-700/10"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white">
                    <route.icon className="size-6" />
                  </span>
                  <ArrowUpRight className="size-5 text-brand-300 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-700" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold text-brand-950">{route.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{route.description}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
