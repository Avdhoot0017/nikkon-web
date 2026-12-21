"use client"

import Link from "next/link"
import { useState } from "react"
import { Mail, Menu, Phone } from "lucide-react"

import { Logo } from "@/components/shared/logo"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { siteConfig } from "@/lib/site"

import { isMenuGroup, type NavEntry } from "./nav-types"

export function MobileNav({ navigation }: { navigation: NavEntry[] }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon-lg" className="rounded-full lg:hidden" aria-label="Open menu">
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full gap-0 overflow-y-auto sm:max-w-md">
        <SheetHeader className="border-b">
          <SheetTitle asChild>
            <div onClick={close}>
              <Logo />
            </div>
          </SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>

        <nav className="flex flex-col px-4 py-2" aria-label="Mobile">
          <Accordion type="single" collapsible>
            {navigation.map((entry) =>
              isMenuGroup(entry) ? (
                <AccordionItem key={entry.href} value={entry.href}>
                  <AccordionTrigger className="py-4 text-base font-semibold text-brand-950">{entry.title}</AccordionTrigger>
                  <AccordionContent>
                    <ul className="flex flex-col gap-1">
                      {entry.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={close}
                            className="flex items-center gap-3 rounded-md px-2 py-2 text-sm text-foreground hover:bg-brand-50"
                          >
                            <span className="flex size-7 items-center justify-center rounded bg-brand-50 font-mono text-[0.6rem] font-semibold text-brand-700">
                              {link.icon ?? link.badge}
                            </span>
                            {link.title}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link href={entry.href} onClick={close} className="block px-2 py-2 text-sm font-semibold text-brand-700">
                          View all {entry.title.toLowerCase()} →
                        </Link>
                      </li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ) : (
                <Link
                  key={entry.href}
                  href={entry.href}
                  onClick={close}
                  className="border-b py-4 text-base font-semibold text-brand-950"
                >
                  {entry.title}
                </Link>
              )
            )}
          </Accordion>
          <Link href="/contact" onClick={close} className="py-4 text-base font-semibold text-brand-950">
            Contact
          </Link>
        </nav>

        <div className="mt-auto flex flex-col gap-3 border-t bg-brand-50/60 p-4">
          <Button asChild size="lg" className="h-11 rounded-full">
            <Link href="/contact?type=quote" onClick={close}>
              Request a quote
            </Link>
          </Button>
          <a href={siteConfig.contact.phones[0].href} className="flex items-center gap-2 text-sm text-brand-950">
            <Phone className="size-4 text-brand-700" /> {siteConfig.contact.phones[0].display}
          </a>
          <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2 text-sm text-brand-950">
            <Mail className="size-4 text-brand-700" /> {siteConfig.contact.email}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  )
}
