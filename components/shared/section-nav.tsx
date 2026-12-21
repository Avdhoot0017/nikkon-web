"use client"

import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

type Section = { id: string; label: string }

/** Sticky in-page navigation that highlights the section currently in view. */
export function SectionNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: "-40% 0px -55% 0px" }
    )
    sections.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [sections])

  return (
    <nav aria-label="On this page" className="sticky top-[72px] z-30 border-b border-brand-100 bg-white/90 backdrop-blur-md">
      <ul className="container-site flex gap-1 overflow-x-auto py-2">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={active === section.id ? "true" : undefined}
              className={cn(
                "block rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                active === section.id ? "bg-brand-700 text-white" : "text-muted-foreground hover:bg-brand-50 hover:text-brand-950"
              )}
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
