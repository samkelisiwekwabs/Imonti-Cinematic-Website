"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Camera,
  Video,
  Palette,
  ArrowLeft,
  Play,
  ImageIcon,
  ExternalLink,
  Calendar,
  User,
  Tag,
  ChevronUp,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function WorkPage() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-amber-400/5"></div>
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-b border-amber-400/30 shadow-2xl shadow-amber-400/10">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between py-4">
              <div className="flex items-center gap-3">
                <Link href="/" className="flex items-center gap-3">
                  <Image
                    src="/images/icu-logo.png"
                    alt="Imonti Cinematic Unit Logo"
                    width={48}
                    height={48}
                    className="object-contain drop-shadow-lg"
                  />
                </Link>
              </div>
              <div className="flex items-center gap-6">
                <Link
                  href="/project"
                  className="text-white hover:text-amber-400 transition-all duration-300 hover:scale-105 transform relative group text-sm"
                >
                  Start Project
                </Link>
                <Link
                  href="/#contact"
                  className="text-white hover:text-amber-400 transition-all duration-300 hover:scale-105 transform relative group text-sm"
                >
                  Contact
                </Link>
                <Link
                  href="/"
                  className="text-white hover:text-amber-400 transition-all duration-300 hover:scale-105 transform relative group text-sm"
                >
                  <ArrowLeft className="h-4 w-4 mr-2 inline" />
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="pt-32 pb-20 bg-black">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400 bg-clip-text text-transparent mb-6 font-serif">
                Our Work
              </h1>
              <p className="text-lg text-white mb-10 max-w-2xl mx-auto leading-relaxed">
                Explore our diverse portfolio of photography, videography, and graphic design projects that showcase our
                commitment to excellence and creativity.
              </p>
            </div>
          </div>
        </section>

        {/* Portfolio Filter */}
        <section className="py-8 bg-gradient-to-br from-gray-900/50 to-black/50">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4">
              <Button className="bg-amber-500 text-black hover:bg-amber-600">All Work</Button>
              <Button
                variant="outline"
                className="border-amber-400 text-amber-400 hover:bg-amber-500 hover:text-black bg-transparent"
              >
                Photography
              </Button>
              <Button
                variant="outline"
                className="border-amber-400 text-amber-400 hover:bg-amber-500 hover:text-black bg-transparent"
              >
                Videography
              </Button>
              <Button
                variant="outline"
                className="border-amber-400 text-amber-400 hover:bg-amber-500 hover:text-black bg-transparent"
              >
                Graphic Design
              </Button>
            </div>
          </div>
        </section>

        {/* Portfolio Grid */}
        <section className="py-20 bg-gradient-to-br from-gray-800 to-black">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Photography Projects */}
                <Card className="group hover-lift bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20 hover:border-amber-500 transition-all duration-300 overflow-hidden">
                  <div className="relative h-64 bg-gradient-to-br from-amber-500/20 to-gray-900/20 flex items-center justify-center">
                    <Camera className="h-16 w-16 text-amber-500 group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute top-4 right-4">
                      <Play className="h-6 w-6 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-amber-500/20 text-amber-400 px-2 py-1 rounded text-xs">Photography</span>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-amber-400">Corporate Event Coverage</CardTitle>
                    <CardDescription className="text-gray-400">
                      Professional event photography for major corporate gathering
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Calendar className="h-4 w-4" />
                        <span>March 2024</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <User className="h-4 w-4" />
                        <span>Luvo Mkhize</span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 w-full"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Project
                    </Button>
                  </CardContent>
                </Card>

                <Card className="group hover-lift bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20 hover:border-amber-500 transition-all duration-300 overflow-hidden">
                  <div className="relative h-64 bg-gradient-to-br from-amber-500/20 to-gray-900/20 flex items-center justify-center">
                    <Video className="h-16 w-16 text-amber-500 group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute top-4 right-4">
                      <Play className="h-6 w-6 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-amber-500/20 text-amber-400 px-2 py-1 rounded text-xs">Videography</span>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-amber-400">Cultural Heritage Documentary</CardTitle>
                    <CardDescription className="text-gray-400">
                      Documentary showcasing Eastern Cape's rich cultural traditions
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Calendar className="h-4 w-4" />
                        <span>February 2024</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <User className="h-4 w-4" />
                        <span>Baphiwe Mali</span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 w-full"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Watch Video
                    </Button>
                  </CardContent>
                </Card>

                <Card className="group hover-lift bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20 hover:border-amber-500 transition-all duration-300 overflow-hidden">
                  <div className="relative h-64 bg-gradient-to-br from-amber-500/20 to-gray-900/20 flex items-center justify-center">
                    <Palette className="h-16 w-16 text-amber-500 group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute top-4 right-4">
                      <ImageIcon className="h-6 w-6 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-amber-500/20 text-amber-400 px-2 py-1 rounded text-xs">Graphic Design</span>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-amber-400">Brand Identity Package</CardTitle>
                    <CardDescription className="text-gray-400">
                      Complete visual identity for emerging South African business
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Calendar className="h-4 w-4" />
                        <span>January 2024</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Tag className="h-4 w-4" />
                        <span>Branding</span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 w-full"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Design
                    </Button>
                  </CardContent>
                </Card>

                <Card className="group hover-lift bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20 hover:border-amber-500 transition-all duration-300 overflow-hidden">
                  <div className="relative h-64 bg-gradient-to-br from-amber-500/20 to-gray-900/20 flex items-center justify-center">
                    <Camera className="h-16 w-16 text-amber-500 group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute top-4 right-4">
                      <Play className="h-6 w-6 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-amber-500/20 text-amber-400 px-2 py-1 rounded text-xs">Photography</span>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-amber-400">Music Artist Portrait Session</CardTitle>
                    <CardDescription className="text-gray-400">
                      Creative portrait photography for emerging musician
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Calendar className="h-4 w-4" />
                        <span>December 2023</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <User className="h-4 w-4" />
                        <span>Luvo Mkhize</span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 w-full"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Gallery
                    </Button>
                  </CardContent>
                </Card>

                <Card className="group hover-lift bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20 hover:border-amber-500 transition-all duration-300 overflow-hidden">
                  <div className="relative h-64 bg-gradient-to-br from-amber-500/20 to-gray-900/20 flex items-center justify-center">
                    <Video className="h-16 w-16 text-amber-500 group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute top-4 right-4">
                      <Play className="h-6 w-6 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-amber-500/20 text-amber-400 px-2 py-1 rounded text-xs">Videography</span>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-amber-400">Commercial Advertisement</CardTitle>
                    <CardDescription className="text-gray-400">
                      High-impact commercial video for local business
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Calendar className="h-4 w-4" />
                        <span>November 2023</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <User className="h-4 w-4" />
                        <span>Bongo Mswi</span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 w-full"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Watch Video
                    </Button>
                  </CardContent>
                </Card>

                <Card className="group hover-lift bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20 hover:border-amber-500 transition-all duration-300 overflow-hidden">
                  <div className="relative h-64 bg-gradient-to-br from-amber-500/20 to-gray-900/20 flex items-center justify-center">
                    <Palette className="h-16 w-16 text-amber-500 group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute top-4 right-4">
                      <ImageIcon className="h-6 w-6 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-amber-500/20 text-amber-400 px-2 py-1 rounded text-xs">Graphic Design</span>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-amber-400">Event Marketing Materials</CardTitle>
                    <CardDescription className="text-gray-400">
                      Complete marketing suite for cultural festival
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Calendar className="h-4 w-4" />
                        <span>October 2023</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Tag className="h-4 w-4" />
                        <span>Marketing</span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 w-full"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Campaign
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 font-serif text-amber-400">
                Ready to Create Something Amazing?
              </h2>
              <p className="text-lg text-gray-400 mb-8">
                Let's bring your vision to life with our professional photography, videography, and graphic design
                services.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/project">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black hover:from-amber-600 hover:to-yellow-600 hover:scale-105 transform transition-all duration-300"
                  >
                    Start Your Project
                  </Button>
                </Link>
                <Link href="/#contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-amber-400 text-amber-400 hover:bg-amber-500 hover:text-black hover:scale-105 transform transition-all duration-300 bg-transparent"
                  >
                    Get In Touch
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-amber-400/20 bg-black">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/images/icu-logo.png"
                  alt="Imonti Cinematic Unit Logo"
                  width={32}
                  height={32}
                  className="object-contain"
                />
                <span className="font-bold text-amber-400">Imonti Cinematic Unit</span>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-right">
                <p className="text-white">© 2024 Imonti Cinematic Unit. All rights reserved.</p>
                <p className="text-gray-400 text-sm">
                  Created by{" "}
                  <a
                    href="https://kwabstechnologies.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:text-amber-300 transition-colors duration-300 underline"
                  >
                    Kwabs Technologies
                  </a>
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-amber-500 to-yellow-500 text-black p-3 rounded-full shadow-lg hover:from-amber-600 hover:to-yellow-600 hover:scale-110 transform transition-all duration-300 animate-pulse-glow"
          aria-label="Scroll to top"
        >
          <ChevronUp className="h-6 w-6" />
        </button>
      )}
    </div>
  )
}
