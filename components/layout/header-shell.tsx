"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"

import { Logo } from "@/components/shared/logo"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { DesktopNav } from "./desktop-nav"
import { MobileNav } from "./mobile-nav"
import type { NavEntry } from "./nav-types"

export function HeaderShell({ navigation }: { navigation: NavEntry[] }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-shadow duration-300",
        scrolled ? "border-border shadow-[0_8px_30px_-12px_rgb(10_31_159/0.18)]" : "border-transparent"
      )}
    >
      <div className="container-site flex h-[72px] items-center justify-between gap-6">
        <Logo />
        <DesktopNav navigation={navigation} />
        <div className="flex items-center gap-2">
          <Button asChild size="lg" className="hidden h-10 rounded-full px-5 sm:inline-flex">
            <Link href="/contact?type=quote">
              Request a quote
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
          <MobileNav navigation={navigation} />
        </div>
      </div>
    </header>
  )
}
