import { industries } from "@/lib/data/industries"
import { products } from "@/lib/data/products"
import { mainNav } from "@/lib/site"

import { HeaderShell } from "./header-shell"
import type { NavEntry } from "./nav-types"

function buildNavigation(): NavEntry[] {
  return mainNav.map((item) => {
    if (item.href === "/products") {
      return {
        ...item,
        links: products.map((product) => ({
          title: product.name,
          href: `/products/${product.slug}`,
          description: product.tagline,
          badge: product.code,
        })),
        featured: {
          title: "Material selector",
          description: "Tell us what your part needs — we'll point you to the right compound.",
          href: "/products#selector",
          image: "/images/hero/polymer-pellets.webp",
        },
      }
    }

    if (item.href === "/industries") {
      return {
        ...item,
        links: industries.map((industry) => {
          const Icon = industry.icon
          return {
            title: industry.name,
            href: `/industries/${industry.slug}`,
            description: industry.tagline,
            icon: <Icon className="size-4" />,
          }
        }),
        featured: {
          title: "Located in India's auto hub",
          description: "Our plant sits in the Chakan belt, minutes from major OEM and Tier-1 plants.",
          href: "/manufacturing#location",
          image: "/images/facility/aerial-chakan.webp",
        },
      }
    }

    return item
  })
}

export function SiteHeader() {
  return <HeaderShell navigation={buildNavigation()} />
}
