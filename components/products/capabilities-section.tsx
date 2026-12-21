import { SectionHeading } from "@/components/shared/section-heading"
import { capabilities } from "@/lib/data/company"

export function CapabilitiesSection() {
  return (
    <section className="bg-brand-950 py-20 text-white sm:py-24">
      <div className="container-site flex flex-col gap-12">
        <SectionHeading
          tone="dark"
          eyebrow="Beyond the catalogue"
          title="Custom compounding & colour solutions"
          description="If a standard compound doesn't fit, we develop one that does."
        />
        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability) => (
            <div key={capability.title} className="flex flex-col gap-4 bg-brand-950 p-6 sm:p-8">
              <capability.icon className="size-8 text-signal" />
              <h3 className="text-lg font-semibold">{capability.title}</h3>
              <p className="text-sm leading-relaxed text-brand-100/75">{capability.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
