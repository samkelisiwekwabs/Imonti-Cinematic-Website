import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Manrope } from "next/font/google"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
})

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: "Imonti Cinematic Unit - Photography | Videography | Graphic Design",
  description:
    "Professional photography, videography, and graphic design services in Eastern Cape, South Africa. Specializing in culturally significant content and cinematic storytelling.",
  generator: "v0.app",
  icons: {
    icon: "/images/icu-logo.png",
    shortcut: "/images/icu-logo.png",
    apple: "/images/icu-logo.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${manrope.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
