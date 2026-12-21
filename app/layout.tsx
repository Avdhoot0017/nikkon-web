import type { Metadata, Viewport } from "next"
import { IBM_Plex_Mono, Inter, Manrope } from "next/font/google"

import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { WhatsAppButton } from "@/components/layout/whatsapp-button"
import { JsonLd } from "@/components/shared/json-ld"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { organizationJsonLd } from "@/lib/seo"
import { siteConfig } from "@/lib/site"
import "./globals.css"

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] })
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] })
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Engineering Polymer Compounds Manufacturer, Pune`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: [
    "polymer compounds manufacturer India",
    "PP compounds Pune",
    "glass filled polypropylene",
    "PA66 GF30 compound",
    "ABS compounds",
    "PBT compounds",
    "PC/ABS compounds",
    "engineering plastics Chakan",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_IN",
    images: [{ url: "/images/facility/aerial-chakan.webp", width: 1942, height: 809 }],
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = {
  themeColor: "#0a1f9f",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${manrope.variable} ${plexMono.variable} antialiased`}
    >
      <body className="flex min-h-svh flex-col" suppressHydrationWarning>
        <TooltipProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <WhatsAppButton />
          <Toaster position="top-center" richColors />
        </TooltipProvider>
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  )
}
