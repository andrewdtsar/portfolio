import type { Metadata } from "next"
import { Newsreader, Source_Sans_3 } from "next/font/google"
import "./globals.css"
import { Nav } from "@/components/Nav"
import { Footer } from "@/components/Footer"
import { site } from "@/content/site"

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
})

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap"
})

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Portfolio`,
    template: `%s | ${site.name}`
  },
  description: site.description,
  metadataBase: new URL(site.url),
  openGraph: {
    title: site.name,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website"
  }
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${sourceSans.variable} ${newsreader.variable}`}>
      <body className="min-h-screen bg-slate-100 text-ink">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
