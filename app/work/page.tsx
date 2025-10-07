"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Camera, Video, Palette, ArrowLeft, Play, ExternalLink, Calendar, User, ChevronUp } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function WorkPage() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [activeFilter, setActiveFilter] = useState("All Work")

  useEffect(() => {
    window.scrollTo(0, 0)
    const handleScroll = () => setShowScrollTop(window.scrollY > 300)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  // Projects data
  const projects = [
    {
      id: 1,
      title: "Personal Portrait",
      description: "A captivating personal portrait capturing the essence and personality of the subject.",
      category: "Photography",
      date: "March 2024",
      author: "Luvo Mkhize",
      type: "gallery",
      images: [
      "/images/IMONTI CINEMATIC UNIT LEE 1.jpg",
      "/images/IMONTI CINEMATIC UNIT LEE 2.jpg",
      "/images/IMONTI CINEMATIC UNIT LEE 3.jpg",
      "/images/IMONTI CINEMATIC UNIT LEE 4.jpg",
      "/images/IMONTI CINEMATIC UNIT LEE 5.jpg",
      ],
    },
    {
      id: 2,
      title: "Corporate Marketing Video",
      description: "A professional corporate marketing video showcasing a brand’s products, services, and values",
      category: "Videography",
      date: "February 2024",
      author: "Baphiwe Mali",
      type: "video",
      image: "/videos/also video.mp4",
    },
    {
      id: 3,
      title: "Brand Identity Package",
      description: "Complete visual identity for emerging South African business",
      category: "Graphic Design",
      date: "January 2024",
      author: "Branding Team",
      type: "design",
      image: "/images/loco test 1.jpg",
    },
    {
      id: 4,
      title: "Music Artist Portrait Session",
      description: "Creative portrait photography for emerging musician",
      category: "Photography",
      date: "December 2023",
      author: "Luvo Mkhize",
      type: "gallery",
      images: [
        "/images/imonti cinematic unit 1 LU.jpg",
      "/images/imonti cinematic unit 2 LU.jpg",
      "/images/imonti cinematic unit 3 LU.jpg",
      ],
    },
    {
      id: 5,
      title: "Corporate Event Coverage",
      description: "High-impact commercial video for local business",
      category: "Videography",
      date: "November 2023",
      author: "Bongo Mswi",
      type: "video",
      image: "/videos/AURORA 2024.mp4",
    },
    {
      id: 6,
      title: "Logos and designs",
      description: "Creative logos and designs that visually represent a brand’s identity and message.",
      category: "Graphic Design",
      date: "October 2023",
      author: "Marketing Team",
      type: "design",
      image: "/images/icu-logo.png",
    },
  ]

  const filteredProjects = activeFilter === "All Work"
    ? projects
    : projects.filter((project) => project.category === activeFilter)

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Gradient */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-amber-400/5"></div>
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-b border-amber-400/30 shadow-2xl shadow-amber-400/10">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between py-4">
              <Link href="/" className="flex items-center gap-3">
                <Image src="/images/icu-logo.png" alt="Logo" width={48} height={48} className="object-contain drop-shadow-lg" />
              </Link>
              <div className="flex items-center gap-6">
                <Link href="/project" className="text-white hover:text-amber-400 text-sm transition-all">Start Project</Link>
                <Link href="/#contact" className="text-white hover:text-amber-400 text-sm transition-all">Contact</Link>
                <Link href="/" className="text-white hover:text-amber-400 text-sm transition-all flex items-center gap-1">
                  <ArrowLeft className="h-4 w-4" /> Back to Home
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero */}
        <section className="pt-32 pb-20 bg-black">
          <div className="container mx-auto px-4 text-center max-w-4xl">
            <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400 bg-clip-text text-transparent mb-6 font-serif">
              Our Work
            </h1>
            <p className="text-lg text-white mb-10 leading-relaxed">
              Explore our diverse portfolio of photography, videography, and graphic design projects showcasing creativity and excellence.
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 bg-gradient-to-br from-gray-900/50 to-black/50">
          <div className="container mx-auto px-4 flex flex-wrap justify-center gap-4">
            {["All Work", "Photography", "Videography", "Graphic Design"].map((cat) => (
              <Button
                key={cat}
                variant={activeFilter === cat ? "default" : "outline"}
                className={`${
                  activeFilter === cat
                    ? "bg-amber-500 text-black"
                    : "border-amber-400 text-amber-400 hover:bg-amber-500 hover:text-black bg-transparent"
                }`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </section>

        {/* Portfolio Grid */}
        <section className="py-20 bg-gradient-to-br from-gray-800 to-black">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
             {filteredProjects.map((project) => {
  // Ensure we always have a valid mainImage (string or undefined fallback)
  const mainImage =
    project.type === "gallery"
      ? project.images?.[0] ?? "/fallback.jpg" // fallback image if images is empty/undefined
      : project.image ?? "/fallback.jpg"

  return (
    <Card
      key={project.id}
      className="group hover-lift bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20 hover:border-amber-500 transition-all duration-300 overflow-hidden w-full max-w-xs flex-shrink-0"
    >
      {/* Media */}
      {project.type === "video" ? (
        <div className="relative w-full h-64 overflow-hidden">
          <video
            src={project.image ?? ""}
            autoPlay
            loop
            muted
            className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
          />
        </div>
      ) : (
        <div className="relative w-full h-64 overflow-hidden">
          <Image
            src={mainImage}
            alt={project.title ?? "Project Image"}
            fill
            className="object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
          />
        </div>
      )}

      {/* Info */}
      <CardHeader className="p-4 text-center">
        <CardTitle className="text-amber-400">{project.title}</CardTitle>
        <CardDescription className="text-gray-400">{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            {project.date}
          </div>
          <div className="flex items-center gap-2">
            <User className="h-4 w-4" />
            {project.author}
          </div>
        </div>
       <Link href={`/gallery/project/${project.id}`}>
          <Button
            variant="ghost"
            size="sm"
            className="text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 w-full"
          >
            {project.type === "video" ? (
              <Play className="h-4 w-4 mr-2" />
            ) : (
              <ExternalLink className="h-4 w-4 mr-2" />
            )}
            {project.type === "video" ? "Watch Video" : "View Project"}
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
})}

            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-center">
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 font-serif text-amber-400">Ready to Create Something Amazing?</h2>
            <p className="text-lg text-gray-400 mb-8">Let's bring your vision to life with professional photography, videography, and graphic design services.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/project"><Button size="lg" className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black hover:from-amber-600 hover:to-yellow-600 hover:scale-105 transform transition-all duration-300">Start Your Project</Button></Link>
              <Link href="/#contact"><Button size="lg" variant="outline" className="border-amber-400 text-amber-400 hover:bg-amber-500 hover:text-black hover:scale-105 transform transition-all duration-300 bg-transparent">Get In Touch</Button></Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-amber-400/20 bg-black">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Image src="/images/icu-logo.png" alt="Logo" width={32} height={32} className="object-contain"/>
              <span className="font-bold text-amber-400">Imonti Cinematic Unit</span>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-right">
              <p className="text-white">© 2024 Imonti Cinematic Unit. All rights reserved.</p>
              <p className="text-gray-400 text-sm">Created by <a href="https://kwabstechnologies.co.za" target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:text-amber-300 underline">Kwabs Technologies</a></p>
            </div>
          </div>
        </footer>
      </div>

      {/* Scroll Top */}
      {showScrollTop && (
        <button onClick={scrollToTop} className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-amber-500 to-yellow-500 text-black p-3 rounded-full shadow-lg hover:from-amber-600 hover:to-yellow-600 hover:scale-110 transform transition-all duration-300 animate-pulse-glow" aria-label="Scroll to top">
          <ChevronUp className="h-6 w-6"/>
        </button>
      )}
    </div>
  )
}
