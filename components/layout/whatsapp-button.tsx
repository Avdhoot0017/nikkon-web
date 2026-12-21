import { MessageCircle } from "lucide-react"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { siteConfig } from "@/lib/site"

export function WhatsAppButton() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <a
          href={siteConfig.contact.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Nikkon Polymers on WhatsApp"
          className="fixed right-5 bottom-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-[#25d366]/40 focus-visible:outline-none"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366]/40 [animation-duration:2.5s]" aria-hidden />
          <MessageCircle className="relative size-7" />
        </a>
      </TooltipTrigger>
      <TooltipContent side="left">Chat on WhatsApp</TooltipContent>
    </Tooltip>
  )
}
