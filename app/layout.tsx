import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import Script from "next/script"
import { Toaster } from "sonner"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ReduxProvider } from "@/components/providers/redux-provider"
import { cn } from "@/lib/utils"
import { getEnv } from "@/core/config/env"

export const metadata: Metadata = {
  metadataBase: new URL(getEnv().APP_URL),
  title: {
    template: "%s | PostCraft",
    default: "PostCraft — 3 AI Posts, One Idea",
  },
  description:
    "Drop a topic. Get 3 social-ready variants ranked by engagement, clarity, and readability. Write better posts in half the time.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "PostCraft",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  alternates: {
    types: {
      "text/markdown": "/llms.txt",
    },
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
}

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <ReduxProvider>
          <ThemeProvider>
            <TooltipProvider>{children}</TooltipProvider>
          </ThemeProvider>
        </ReduxProvider>
        <Toaster />
        <Script
          src="https://www.supportkori.com/widget.js"
          data-id="montasim"
          data-message="Support montasim"
          data-color="#FFDD00"
          data-position="right"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
