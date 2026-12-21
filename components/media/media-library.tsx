"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { Images, SquarePlay, type LucideIcon } from "lucide-react"

import { PhotoGallery } from "@/components/media/photo-gallery"
import { VideoGallery } from "@/components/media/video-gallery"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

type Props = {
  photos: React.ComponentProps<typeof PhotoGallery>["photos"]
  videos: React.ComponentProps<typeof VideoGallery>["videos"]
}

type View = "photos" | "videos"

/** Photos / videos switcher with a sliding segmented control. */
export function MediaLibrary({ photos, videos }: Props) {
  const [view, setView] = useState<View>("photos")
  const reduceMotion = useReducedMotion()

  const options: { value: View; label: string; count: number; icon: LucideIcon }[] = [
    { value: "photos", label: "Photos", count: photos.length, icon: Images },
    { value: "videos", label: "Videos", count: videos.length, icon: SquarePlay },
  ]

  return (
    <Tabs value={view} onValueChange={(value) => setView(value as View)} className="gap-8">
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">Gallery</p>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
            {view === "photos" ? "From the stand" : "Nikkon on video"}
          </h2>
        </div>

        <TabsList className="h-auto w-full gap-1 rounded-full border border-zinc-200 bg-zinc-100 p-1 sm:w-fit">
          {options.map(({ value, label, count, icon: Icon }) => {
            const active = view === value
            return (
              <TabsTrigger
                key={value}
                value={value}
                className={cn(
                  "relative h-10 flex-1 gap-2 rounded-full border-0 px-5 text-sm font-medium transition-colors data-active:bg-transparent data-active:shadow-none sm:flex-none",
                  active ? "text-white data-active:text-white" : "text-zinc-600 hover:text-zinc-950"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="media-tab"
                    className="absolute inset-0 -z-0 rounded-full bg-zinc-950 shadow-sm"
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <Icon className="relative" data-icon="inline-start" />
                <span className="relative">{label}</span>
                <span
                  className={cn(
                    "relative rounded-full px-1.5 py-px font-mono text-[0.68rem] tabular-nums transition-colors",
                    active ? "bg-white/15 text-white" : "bg-white text-zinc-500"
                  )}
                >
                  {count}
                </span>
              </TabsTrigger>
            )
          })}
        </TabsList>
      </div>

      <TabsContent value="photos" className="data-active:animate-in data-active:fade-in-0 data-active:slide-in-from-bottom-2">
        <PhotoGallery photos={photos} />
      </TabsContent>
      <TabsContent value="videos" className="data-active:animate-in data-active:fade-in-0 data-active:slide-in-from-bottom-2">
        <VideoGallery videos={videos} />
      </TabsContent>
    </Tabs>
  )
}
