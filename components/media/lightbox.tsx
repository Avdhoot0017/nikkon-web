"use client"

import Image from "next/image"
import { useEffect, type ReactNode } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type LightboxProps = {
  open: boolean
  onClose: () => void
  /** Zero-based position of the current item. */
  index: number
  total: number
  onStep: (delta: number) => void
  title: string
  description?: string
  children: ReactNode
  /** Thumbnail strip or other controls under the stage. */
  footer?: ReactNode
}

/**
 * Full-screen, dark media viewer shared by the photo and video galleries:
 * a header with title, counter and close, the media stage with side arrows,
 * and an optional footer. Arrow keys step through items; Esc closes.
 */
export function Lightbox({ open, onClose, index, total, onStep, title, description, children, footer }: LightboxProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") onStep(1)
      if (event.key === "ArrowLeft") onStep(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onStep])

  return (
    <DialogPrimitive.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-zinc-950/[0.97] backdrop-blur-xl duration-200 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
        <DialogPrimitive.Content
          className="fixed inset-0 z-50 flex flex-col text-white outline-none duration-300 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-[0.98] data-closed:animate-out data-closed:fade-out-0"
          onOpenAutoFocus={(event) => event.preventDefault()}
        >
          <header className="flex items-center gap-4 px-4 py-4 sm:px-8">
            <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-xs text-white/70 tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <div className="min-w-0 flex-1">
              <DialogPrimitive.Title className="truncate text-sm font-medium sm:text-base">{title}</DialogPrimitive.Title>
              <DialogPrimitive.Description className={cn("truncate text-xs text-white/55", !description && "sr-only")}>
                {description ?? title}
              </DialogPrimitive.Description>
            </div>
            <DialogPrimitive.Close asChild>
              <Button
                size="icon-lg"
                variant="ghost"
                className="rounded-full border border-white/15 text-white hover:bg-white/10 hover:text-white"
                aria-label="Close"
              >
                <X />
              </Button>
            </DialogPrimitive.Close>
          </header>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            {children}
            {total > 1 && (
              <>
                <StepButton direction="previous" onClick={() => onStep(-1)} />
                <StepButton direction="next" onClick={() => onStep(1)} />
              </>
            )}
          </div>

          {footer && <div className="px-4 pt-4 pb-5 sm:px-8">{footer}</div>}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

function StepButton({ direction, onClick }: { direction: "previous" | "next"; onClick: () => void }) {
  const Icon = direction === "next" ? ChevronRight : ChevronLeft
  return (
    <Button
      size="icon-lg"
      variant="ghost"
      onClick={onClick}
      aria-label={direction === "next" ? "Next" : "Previous"}
      className={cn(
        "absolute top-1/2 size-12 -translate-y-1/2 rounded-full border border-white/15 bg-black/40 text-white backdrop-blur hover:bg-white hover:text-zinc-900",
        direction === "next" ? "right-2 sm:right-5" : "left-2 sm:left-5"
      )}
    >
      <Icon className="size-5" />
    </Button>
  )
}

/** Horizontal strip of thumbnails for jumping straight to an item. */
export function ThumbnailStrip({
  items,
  activeIndex,
  onSelect,
  aspect = "aspect-[4/3]",
}: {
  items: { key: string; src: string; label: string }[]
  activeIndex: number
  onSelect: (index: number) => void
  aspect?: string
}) {
  useEffect(() => {
    document.querySelector(`[data-thumb="${activeIndex}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" })
  }, [activeIndex])

  return (
    <ul className="mx-auto flex max-w-5xl justify-start gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:justify-center">
      {items.map((item, i) => (
        <li key={item.key} className="shrink-0">
          <button
            type="button"
            data-thumb={i}
            onClick={() => onSelect(i)}
            aria-label={item.label}
            aria-current={i === activeIndex}
            className={cn(
              "relative block h-14 overflow-hidden rounded-lg ring-2 transition sm:h-16",
              aspect,
              i === activeIndex ? "opacity-100 ring-white" : "opacity-45 ring-transparent hover:opacity-80"
            )}
          >
            <Image src={item.src} alt="" fill sizes="120px" className="object-cover" />
          </button>
        </li>
      ))}
    </ul>
  )
}
