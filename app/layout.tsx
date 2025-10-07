import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Manrope } from "next/font/google"
import "./globals.css"
import toast from "react-hot-toast";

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
    icon: [
      { url: "/favicon_16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon_32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon_48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon_64x64.png", sizes: "64x64", type: "image/png" },
      { url: "/favicon_128x128.png", sizes: "128x128", type: "image/png" },
      { url: "/favicon_256x256.png", sizes: "256x256", type: "image/png" },
      { url: "/favicon_512x512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon_512x512.png",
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
