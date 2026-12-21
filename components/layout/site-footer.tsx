import Link from "next/link"
import { ArrowUpRight, BadgeCheck, Mail, MapPin, Phone, SquarePlay } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { industries } from "@/lib/data/industries"
import { products } from "@/lib/data/products"
import { footerNav, siteConfig } from "@/lib/site"

export function SiteFooter() {
  const { contact, address, certifications, social } = siteConfig

  const columns = [
    {
      title: "Products",
      links: products.map((product) => ({ title: product.name, href: `/products/${product.slug}` })),
    },
    {
      title: "Industries",
      links: industries.map((industry) => ({ title: industry.name, href: `/industries/${industry.slug}` })),
    },
    { title: "Company", links: footerNav.company },
    { title: "Support", links: footerNav.support },
  ]

  return (
    <footer className="relative overflow-hidden bg-brand-950 text-brand-100">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="container-site relative">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.1fr_2fr] lg:py-20">
          <div className="flex flex-col gap-6">
            <div className="inline-flex w-fit rounded-xl bg-white p-3">
              {/* eslint-disable-next-line @next/next/no-img-element -- small static logo on a light chip */}
              <img src="/images/brand/logo.webp" alt={siteConfig.name} width={160} height={61} className="h-12 w-auto" />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-brand-100/80">
              Engineering polymer compounds and colour solutions, formulated and tested in Chakan for moulders across India.
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <a href={address.mapsHref} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
                <MapPin className="mt-0.5 size-4 shrink-0 text-signal" />
                <span>{address.lines.join(", ")}</span>
              </a>
              {contact.phones.map((phone) => (
                <a key={phone.href} href={phone.href} className="flex items-center gap-3 hover:text-white">
                  <Phone className="size-4 text-signal" />
                  {phone.display} <span className="text-brand-100/50">· {phone.label}</span>
                </a>
              ))}
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 hover:text-white">
                <Mail className="size-4 text-signal" /> {contact.email}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-4">
                <h3 className="font-mono text-xs font-medium tracking-[0.2em] text-white uppercase">{column.title}</h3>
                <ul className="flex flex-col gap-2.5 text-sm">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-brand-100/75 transition-colors hover:text-white">
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-white/5 p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="flex size-12 items-center justify-center rounded-full bg-signal/15 text-signal">
              <BadgeCheck className="size-6" />
            </span>
            <div>
              <p className="font-semibold text-white">{certifications.iso9001.standard} certified</p>
              <p className="text-xs text-brand-100/70">
                Certificate {certifications.iso9001.certificateNo} · IATF 16949 in progress
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button asChild variant="outline" className="h-10 rounded-full border-white/20 bg-transparent px-4 text-white hover:bg-white/10 hover:text-white">
              <a href={social.youtube} target="_blank" rel="noopener noreferrer">
                <SquarePlay data-icon="inline-start" /> YouTube
              </a>
            </Button>
            <Button asChild className="h-10 rounded-full bg-white px-4 text-brand-800 hover:bg-brand-50">
              <Link href="/contact?type=quote">
                Start an enquiry <ArrowUpRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </div>

        <Separator className="mt-10 bg-white/10" />
        <div className="flex flex-col gap-2 py-6 text-xs text-brand-100/60 sm:flex-row sm:justify-between">
          <p>© {siteConfig.name}. All rights reserved.</p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
