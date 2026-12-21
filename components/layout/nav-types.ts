import type { ReactNode } from "react"

export type MenuLink = {
  title: string
  href: string
  description?: string
  /** Short code chip, e.g. "PA66". */
  badge?: string
  icon?: ReactNode
}

export type MenuGroup = {
  title: string
  href: string
  links: MenuLink[]
  featured?: {
    title: string
    description: string
    href: string
    image: string
  }
}

export type NavEntry = MenuGroup | { title: string; href: string }

export function isMenuGroup(entry: NavEntry): entry is MenuGroup {
  return "links" in entry
}
