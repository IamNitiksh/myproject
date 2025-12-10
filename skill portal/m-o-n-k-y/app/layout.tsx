import type React from "react"
import { Roboto_Mono } from "next/font/google"
import "./globals.css"
import type { Metadata } from "next"
import { V0Provider } from "@/lib/v0-context"
import { AuthProvider } from "@/lib/auth-context"
import localFont from "next/font/local"
import { ThemeProvider } from "@/components/theme-provider"
import ConditionalSidebarWrapper from "@/components/layout/conditional-sidebar-wrapper"
import HydrationFix from "@/components/hydration-fix"

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
})

const rebelGrotesk = localFont({
  src: "../public/fonts/Rebels-Fett.woff2",
  variable: "--font-rebels",
  display: "swap",
})

const isV0 = process.env["VERCEL_URL"]?.includes("vusercontent.net") ?? false

export const metadata: Metadata = {
  title: {
    template: "%s – M.O.N.K.Y OS",
    default: "M.O.N.K.Y OS",
  },
  description: "The ultimate OS for rebels. Making the web for brave individuals.",
  generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth dark" style={{ colorScheme: "dark" }}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes" />
        <link rel="preload" href="/fonts/Rebels-Fett.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className={`${rebelGrotesk.variable} ${robotoMono.variable} antialiased`}>
        <HydrationFix />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem storageKey="theme">
          <AuthProvider>
            <V0Provider isV0={isV0}>
              <ConditionalSidebarWrapper>
                {children}
              </ConditionalSidebarWrapper>
            </V0Provider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
