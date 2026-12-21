import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site"

type CtaBandProps = {
  title?: string
  description?: string
}

export function CtaBand({
  title = "Let's build the right polymer solution together.",
  description = "Whether you need a standard compound, a custom formulation or a colour match, our team will work through your requirements with you.",
}: CtaBandProps) {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
          <div className="absolute -right-24 -bottom-24 size-80 rounded-full bg-signal/30 blur-3xl" aria-hidden />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex max-w-2xl flex-col gap-3">
              <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
              <p className="text-brand-100/85">{description}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-full bg-white px-6 text-brand-800 hover:bg-brand-50">
                <Link href="/contact?type=quote">
                  Start an enquiry <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-white/30 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white"
              >
                <a href={siteConfig.contact.phones[0].href}>
                  <Phone data-icon="inline-start" /> {siteConfig.contact.phones[0].display}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
