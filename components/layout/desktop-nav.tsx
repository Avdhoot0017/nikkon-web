import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"

import { isMenuGroup, type MenuGroup, type NavEntry } from "./nav-types"

export function DesktopNav({ navigation }: { navigation: NavEntry[] }) {
  return (
    <NavigationMenu className="hidden lg:flex">
      <NavigationMenuList className="gap-0.5">
        {navigation.map((entry) =>
          isMenuGroup(entry) ? (
            <NavigationMenuItem key={entry.href}>
              <NavigationMenuTrigger className="bg-transparent text-[0.9rem] font-medium text-brand-950">
                {entry.title}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <MegaMenuPanel group={entry} />
              </NavigationMenuContent>
            </NavigationMenuItem>
          ) : (
            <NavigationMenuItem key={entry.href}>
              <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle(), "bg-transparent text-[0.9rem] font-medium text-brand-950")}>
                <Link href={entry.href}>{entry.title}</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          )
        )}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function MegaMenuPanel({ group }: { group: MenuGroup }) {
  return (
    <div className="grid w-[760px] grid-cols-[1fr_260px] gap-2 p-2">
      <ul className="grid grid-cols-2 gap-1">
        {group.links.map((link) => (
          <li key={link.href}>
            <NavigationMenuLink asChild>
              <Link href={link.href} className="flex flex-row items-start gap-3 rounded-lg p-3 hover:bg-brand-50">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md bg-brand-50 font-mono text-[0.65rem] font-semibold text-brand-700 ring-1 ring-brand-100">
                  {link.icon ?? link.badge}
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-brand-950">{link.title}</span>
                  {link.description && (
                    <span className="line-clamp-2 text-xs leading-snug text-muted-foreground">{link.description}</span>
                  )}
                </span>
              </Link>
            </NavigationMenuLink>
          </li>
        ))}
        <li className="col-span-2 border-t pt-1">
          <NavigationMenuLink asChild>
            <Link href={group.href} className="flex-row items-center justify-between rounded-lg p-3 text-sm font-semibold text-brand-700 hover:bg-brand-50">
              View all {group.title.toLowerCase()}
              <ArrowUpRight className="size-4" />
            </Link>
          </NavigationMenuLink>
        </li>
      </ul>
      {group.featured && (
        <NavigationMenuLink asChild>
          <Link
            href={group.featured.href}
            className="group/featured relative flex h-full min-h-64 flex-col justify-end overflow-hidden rounded-lg p-5 text-white"
          >
            <Image
              src={group.featured.image}
              alt=""
              fill
              sizes="260px"
              className="object-cover transition-transform duration-500 group-hover/featured:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/70 to-brand-950/10" aria-hidden />
            <span className="relative text-base font-semibold">{group.featured.title}</span>
            <span className="relative mt-1 text-xs leading-relaxed text-brand-100">{group.featured.description}</span>
          </Link>
        </NavigationMenuLink>
      )}
    </div>
  )
}
