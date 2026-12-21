import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, MapPin, Navigation, Route, Truck } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site"

const advantages = [
  {
    icon: Navigation,
    title: "Inside the Chakan auto cluster",
    description: "Opposite Volkswagen and near Tata and Skoda — one of India's largest concentrations of automotive and component plants.",
  },
  {
    icon: Truck,
    title: "Short, dependable supply lines",
    description: "Proximity to Pune-region moulders means quicker trials, faster replenishment and less inventory on your floor.",
  },
  {
    icon: Route,
    title: "Connected to the rest of India",
    description: "Road links via the Pune–Nashik highway and the Mumbai–Pune corridor for dispatch across Maharashtra and beyond.",
  },
]

/** Aerial view of the plant with its neighbours, plus why location matters to buyers. */
export function LocationSpotlight() {
  return (
    <section id="location" className="relative overflow-hidden bg-brand-50/50 py-20 sm:py-28">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-brand-950/15">
            <Image
              src="/images/facility/aerial-chakan.webp"
              alt="Aerial view of the Nikkon Polymers plant in Chakan with Volkswagen, Skoda and Tata facilities nearby"
              width={1942}
              height={809}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="h-auto w-full"
            />
            <span className="absolute top-[72%] left-[49%] flex size-5 items-center justify-center" aria-hidden>
              <span className="absolute size-full animate-ping rounded-full bg-signal/70" />
              <span className="relative size-3 rounded-full border-2 border-white bg-signal" />
            </span>
          </div>
          <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:left-10">
            <span className="flex size-10 items-center justify-center rounded-full bg-brand-700 text-white">
              <MapPin className="size-5" />
            </span>
            <div className="text-sm">
              <p className="font-semibold text-brand-950">Nighoje, Chakan</p>
              <p className="text-xs text-muted-foreground">Pune, Maharashtra 410501</p>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Strategic location"
            title="Right where India's vehicles and appliances are made."
            description="Our plant is part of the Chakan–Talegaon industrial belt near Pune — putting our lab and compounding lines a short drive from the moulders we work with."
          />
          <ul className="flex flex-col gap-5">
            {advantages.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-brand-100 bg-white text-brand-700">
                  <item.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-brand-950">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Button asChild className="h-11 rounded-full px-5">
              <Link href="/contact?type=visit">Plan a plant visit</Link>
            </Button>
            <Button asChild variant="outline" className="h-11 rounded-full px-5">
              <a href={siteConfig.address.mapsHref} target="_blank" rel="noopener noreferrer">
                Open in Google Maps <ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
