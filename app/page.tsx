"use client"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Camera,
  Video,
  Palette,
  Users,
  Award,
  Globe,
  Sparkles,
  Film,
  Zap,
  Star,
  Quote,
  Play,
  ImageIcon,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  MessageCircle,
  ChevronUp,
  Menu, X,Volume2, VolumeX,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function HomePage() {

  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
      setIsMuted(videoRef.current.muted)
    }
  }
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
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
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Subtle gold gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-amber-400/5"></div>

        {/* Animated film strip elements with gold theme */}
        <div className="absolute top-10 left-10 animate-float opacity-30">
          <div className="w-16 h-4 bg-gradient-to-r from-amber-400/60 to-yellow-500/60 rounded-sm flex gap-1">
            <div className="w-2 h-2 bg-black rounded-full mt-1 ml-1"></div>
            <div className="w-2 h-2 bg-black rounded-full mt-1"></div>
            <div className="w-2 h-2 bg-black rounded-full mt-1"></div>
            <div className="w-2 h-2 bg-black rounded-full mt-1"></div>
          </div>
        </div>

        <div className="absolute top-32 right-20 animate-float opacity-30" style={{ animationDelay: "2s" }}>
          <div className="w-20 h-5 bg-gradient-to-r from-yellow-400/60 to-amber-500/60 rounded-sm flex gap-1">
            <div className="w-2 h-2 bg-black rounded-full mt-1.5 ml-1"></div>
            <div className="w-2 h-2 bg-black rounded-full mt-1.5"></div>
            <div className="w-2 h-2 bg-black rounded-full mt-1.5"></div>
            <div className="w-2 h-2 bg-black rounded-full mt-1.5"></div>
            <div className="w-2 h-2 bg-black rounded-full mt-1.5"></div>
          </div>
        </div>

        <div className="absolute bottom-40 left-1/4 animate-float opacity-30" style={{ animationDelay: "4s" }}>
          <div className="w-12 h-3 bg-gradient-to-r from-amber-400/60 to-yellow-400/60 rounded-sm flex gap-1">
            <div className="w-1.5 h-1.5 bg-black rounded-full mt-0.5 ml-0.5"></div>
            <div className="w-1.5 h-1.5 bg-black rounded-full mt-0.5"></div>
            <div className="w-1.5 h-1.5 bg-black rounded-full mt-0.5"></div>
          </div>
        </div>

        <div className="absolute top-1/2 right-10 animate-float opacity-30" style={{ animationDelay: "6s" }}>
          <div className="w-14 h-3.5 bg-gradient-to-r from-yellow-400/60 to-amber-400/60 rounded-sm flex gap-1">
            <div className="w-1.5 h-1.5 bg-black rounded-full mt-1 ml-1"></div>
            <div className="w-1.5 h-1.5 bg-black rounded-full mt-1"></div>
            <div className="w-1.5 h-1.5 bg-black rounded-full mt-1"></div>
            <div className="w-1.5 h-1.5 bg-black rounded-full mt-1"></div>
          </div>
        </div>

        <div className="absolute bottom-20 right-1/3 animate-float opacity-30" style={{ animationDelay: "8s" }}>
          <div className="w-18 h-4 bg-gradient-to-r from-amber-400/60 to-yellow-500/60 rounded-sm flex gap-1">
            <div className="w-2 h-2 bg-black rounded-full mt-1 ml-1"></div>
            <div className="w-2 h-2 bg-black rounded-full mt-1"></div>
            <div className="w-2 h-2 bg-black rounded-full mt-1"></div>
            <div className="w-2 h-2 bg-black rounded-full mt-1"></div>
            <div className="w-2 h-2 bg-black rounded-full mt-1"></div>
          </div>
        </div>

        {/* Gold animated dots pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-gradient-to-br from-amber-400/40 to-yellow-500/40 rounded-full animate-pulse"></div>
          <div
            className="absolute top-3/4 left-1/3 w-2 h-2 bg-gradient-to-br from-yellow-400/40 to-amber-500/40 rounded-full animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-1/2 right-1/4 w-2.5 h-2.5 bg-gradient-to-br from-amber-400/40 to-yellow-400/40 rounded-full animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute bottom-1/4 left-2/3 w-3 h-3 bg-gradient-to-br from-yellow-400/40 to-amber-400/40 rounded-full animate-pulse"
            style={{ animationDelay: "3s" }}
          ></div>
        </div>
      </div>

      <div className="relative z-10">
         <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-b border-amber-400/30 shadow-2xl shadow-amber-400/10 transition-all duration-300">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between py-4">
              {/* Logo */}
              <div className="flex items-center gap-3">
                  <Link href="/">
                  <a>
                      <Image
                        src="/images/icu-logo.png"
                        alt="Imonti Cinematic Unit Logo"
                        width={48}
                        height={48}
                        className="object-contain drop-shadow-lg"
                      />
                    </a>
                  </Link>
                </div>

              {/* Desktop Menu */}
              <div className="hidden md:flex items-center gap-6">
                {["About", "Services", "Testimonials", "Team", "Contact"].map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="text-white hover:text-amber-400 transition-all duration-300 hover:scale-105 transform relative group text-sm"
                  >
                    {link}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-yellow-500 group-hover:w-full transition-all duration-300"></span>
                  </a>
                ))}
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden">
                <button onClick={toggleMenu} className="text-white">
                  {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
              <div className="md:hidden flex flex-col gap-4 py-4">
                {["About", "Services", "Testimonials", "Team", "Contact"].map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="text-white hover:text-amber-400 transition-all duration-300 text-lg"
                    onClick={() => setIsOpen(false)} // close menu on click
                  >
                    {link}
                  </a>
                ))}
              </div>
            )}
          </div>
         </nav>

        <section className="relative py-20 lg:py-32 pt-40 bg-black">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-yellow-500/10"></div>
            <div className="absolute top-20 left-10 animate-float">
              <Film className="h-8 w-8 text-amber-400/60" />
            </div>
            <div className="absolute top-40 right-20 animate-float" style={{ animationDelay: "1s" }}>
              <Camera className="h-6 w-6 text-yellow-400/60" />
            </div>
            <div className="absolute bottom-20 left-1/4 animate-float" style={{ animationDelay: "2s" }}>
              <Video className="h-10 w-10 text-amber-400/50" />
            </div>
            <div className="absolute top-1/3 right-1/3 animate-float" style={{ animationDelay: "3s" }}>
              <Sparkles className="h-7 w-7 text-yellow-400/50" />
            </div>
            <div className="absolute bottom-1/3 right-10 animate-float" style={{ animationDelay: "4s" }}>
              <Palette className="h-9 w-9 text-amber-400/50" />
            </div>
          </div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center">
              <div className="mb-8 animate-bounce-in">
                <div className="relative inline-block">
                  <Image
                    src="/images/icu-logo.png"
                    alt="Imonti Cinematic Unit Logo"
                    width={120}
                    height={120}
                    className="mx-auto mb-6 object-contain animate-pulse-glow drop-shadow-2xl"
                  />
                  <div className="absolute -top-2 -right-2">
                    <Sparkles className="h-6 w-6 text-amber-400 animate-pulse" />
                  </div>
                </div>
              </div>
              <h1
                className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400 bg-clip-text text-transparent mb-6 font-serif animate-bounce-in"
                style={{ animationDelay: "0.2s" }}
              >
                Imonti Cinematic Unit
              </h1>
              <div
                className="flex items-center justify-center gap-2 mb-8 animate-bounce-in flex-wrap"
                style={{ animationDelay: "0.4s" }}
              >
                <Camera className="h-6 w-6 text-amber-400" />
                <p className="text-xl lg:text-2xl bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent font-semibold">
                  Photography
                </p>
                <span className="text-white">|</span>
                <Video className="h-6 w-6 text-amber-400" />
                <p className="text-xl lg:text-2xl bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent font-semibold">
                  Videography
                </p>
                <span className="text-white">|</span>
                <Palette className="h-6 w-6 text-amber-400" />
                <p className="text-xl lg:text-2xl bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent font-semibold">
                  Graphic Design
                </p>
              </div>
              <p
                className="text-lg text-white mb-10 max-w-2xl mx-auto leading-relaxed animate-bounce-in"
                style={{ animationDelay: "0.6s" }}
              >
                A dynamic team of professionals specializing in photography, videography, and graphic design, committed
                to pushing the limits of artistic expression and delivering captivating, inspiring content.
              </p>
              <div
                className="flex flex-col sm:flex-row gap-4 justify-center animate-bounce-in"
                style={{ animationDelay: "0.8s" }}
              >
                <Link href="/work">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 text-black hover:from-amber-600 hover:via-yellow-600 hover:to-amber-600 hover:scale-105 transform transition-all duration-300 animate-pulse-glow shadow-lg shadow-amber-500/25 font-semibold"
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    View Our Work
                  </Button>
                </Link>
                <a href="#contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-amber-400 text-amber-400 hover:bg-gradient-to-r hover:from-amber-500 hover:to-yellow-500 hover:text-black hover:scale-105 transform transition-all duration-300 bg-transparent backdrop-blur-sm shadow-lg shadow-amber-500/25"
                  >
                    Get In Touch
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-gradient-to-br from-gray-900/90 to-black">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 font-serif bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                About Imonti Cinematic Unit
              </h2>
                <h3 className="text-3xl lg:text-4xl font-bold text-center mb-12 font-serif bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                    Creative movement
                </h3>
                 
                <div className="grid md:grid-cols-1 gap-8 mb-12">              
            
                <Card className="hover-lift bg-gradient-to-br from-gray-900/80 to-black/60 border border-amber-500/30 hover:border-amber-400/60 transition-all duration-500 backdrop-blur-sm shadow-xl shadow-amber-500/10">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                      <Star className="h-5 w-5 text-amber-400" />
                       Celebrating youth creativity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-white leading-relaxed">
                     IMONTI CINEMATIC UNIT is more than just a company; it's a vibrant movement celebrating the limitless potential of youth creativity. Based in East London, we invite you to embark on an exhilarating journey of innovation and artistic exploration with us. Our diverse team of experts in photography, videography, makeup artistry, and graphic design collaborates to deliver holistic content that resonates with audiences of all kinds. Let us be your creative partners, storytellers, and visionaries as we shape the future of digital content, one masterpiece at a time.
             
                    </p>
                  </CardContent>
                </Card> 
                </div>
              <div className="grid md:grid-cols-2 gap-8 mb-12">              
            
                <Card className="hover-lift bg-gradient-to-br from-gray-900/80 to-black/60 border border-amber-500/30 hover:border-amber-400/60 transition-all duration-500 backdrop-blur-sm shadow-xl shadow-amber-500/10">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                      <Award className="h-5 w-5 text-amber-400" />
                      Our Mission
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-white leading-relaxed">
                      Our mandate is to produce high-quality, culturally significant content that engages audiences on a
                      global scale. We are committed to narrating distinctive stories that not only entertain but also
                      enlighten and inspire.
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover-lift bg-gradient-to-br from-gray-900/80 to-black/60 border border-amber-500/30 hover:border-amber-400/60 transition-all duration-500 backdrop-blur-sm shadow-xl shadow-amber-500/10">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                      <Globe className="h-5 w-5 text-amber-400" />
                      Our Vision
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-white leading-relaxed">
                      We envision Imonti Cinematic Unit as a distinguished entity in the cinematic landscape, celebrated
                      for our groundbreaking storytelling and relentless pursuit of excellence.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="text-center">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                  <div className="text-center hover-lift">
                    <div className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent mb-2 animate-pulse">
                      2018
                    </div>
                    <p className="text-gray-400">Established</p>
                  </div>
                  <div className="text-center hover-lift">
                    <div
                      className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent mb-2 animate-pulse"
                      style={{ animationDelay: "0.5s" }}
                    >
                      9
                    </div>
                    <p className="text-gray-400">Team Members</p>
                  </div>
                  <div className="text-center hover-lift">
                    <div
                      className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent mb-2 animate-pulse"
                      style={{ animationDelay: "1s" }}
                    >
                      100+
                    </div>
                    <p className="text-gray-400">Projects Completed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-20 bg-gradient-to-br from-gray-900 to-black">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 font-serif text-amber-400">
                Our Services
              </h2>
              <div className="flex justify-center gap-8 mb-12 flex-wrap">
                {/* Photography Card */}
                <Card className="flex-shrink-0 w-80 bg-black border-amber-500/20 hover:border-amber-500 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 hover-lift">
                  <div className="relative w-full h-48 overflow-hidden">
                    <Image
                      src="/images/NV3A9664-Enhanced-SR1.jpg"
                      alt="Photography"
                      fill
                      className="object-cover opacity-70 hover:opacity-90 transition-opacity duration-300"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <CardTitle className="text-amber-400 text-xl mb-2">Photography</CardTitle>
                    <CardContent>
                      <p className="text-gray-200 text-sm">
                        Professional photography services for events, portraits, corporate, and artistic projects.
                      </p>
                    </CardContent>
                  </div>
                </Card>

                {/* Videography Card */}
                <Card className="flex-shrink-0 w-80 bg-black border-amber-500/20 hover:border-amber-500 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 hover-lift">
                  <div className="relative w-full h-48 overflow-hidden">
                    <video
                      ref={videoRef}
                      src="/videos/also video.mp4"
                      autoPlay
                      loop
                      muted={isMuted}
                      className="w-full h-full object-cover opacity-70 hover:opacity-90 transition-opacity duration-300"
                    />
                    
                    {/* Mute/Unmute button */}
                    <button
                      onClick={toggleMute}
                      className="absolute bottom-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition"
                    >
                      {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                    </button>
                  </div>
                  <div className="p-4 text-center">
                    <CardTitle className="text-amber-400 text-xl mb-2">Videography</CardTitle>
                    <CardContent>
                      <p className="text-gray-200 text-sm">
                        Cinematic videography and film production for documentaries, commercials, and creative content.
                      </p>
                    </CardContent>
                  </div>
                </Card>

                {/* Graphic Design Card */}
                <Card className="flex-shrink-0 w-80 bg-black border-amber-500/20 hover:border-amber-500 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 hover-lift">
                  <div className="relative w-full h-48 overflow-hidden">
                    <Image
                      src="/images/icu-logo.png"
                      alt="Graphic Design"
                      fill
                      className="object-cover opacity-70 hover:opacity-90 transition-opacity duration-300"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <CardTitle className="text-amber-400 text-xl mb-2">Graphic Design</CardTitle>
                    <CardContent>
                      <p className="text-gray-200 text-sm">
                        Creative graphic design solutions for branding, marketing materials, and digital content.
                      </p>
                    </CardContent>
                  </div>
                </Card>
              </div>



              <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-lg p-8 border border-amber-400/20">
                <h3 className="text-2xl font-bold mb-6 text-center font-serif text-amber-400">Why Choose Us?</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center hover-lift">
                    <div className="bg-amber-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 hover:bg-amber-500/30 transition-colors duration-300">
                      <span className="text-2xl font-bold text-amber-500">1</span>
                    </div>
                    <p className="text-gray-400">
                      We create masterpieces that resonate with audiences and elevate brands.
                    </p>
                  </div>
                  <div className="text-center hover-lift">
                    <div className="bg-amber-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 hover:bg-amber-500/30 transition-colors duration-300">
                      <span className="text-2xl font-bold text-amber-500">2</span>
                    </div>
                    <p className="text-gray-400">
                      Our team delivers unmatched creativity and precision, transforming ideas into compelling
                      narratives.
                    </p>
                  </div>
                  <div className="text-center hover-lift">
                    <div className="bg-amber-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 hover:bg-amber-500/30 transition-colors duration-300">
                      <span className="text-2xl font-bold text-amber-500">3</span>
                    </div>
                    <p className="text-gray-400">
                      High-quality, affordable video and photo production services that engage and inspire.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="portfolio" className="py-20 bg-gradient-to-br from-gray-800 to-black">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 font-serif text-amber-400">
                Our Portfolio
              </h2>
              <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
                Explore our diverse collection of creative work spanning photography, videography, and graphic design
                projects.
              </p>

              {/* Portfolio Categories */}
              <div className="grid md:grid-cols-3 gap-8 mb-12">
         <Card className="group flex-shrink-0 w-80 bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20 hover:border-amber-500 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 hover-lift overflow-hidden">
                  {/* Top: Tiled Images */}
                  <div className="relative w-full h-48 grid grid-cols-2 grid-rows-2 gap-1 overflow-hidden bg-gray-900/10">
                    <Image
                      src="/images/imonti cinematic unit 1 LU.jpg"
                      alt="Project 1"
                      fill
                      className="object-contain"
                      style={{ gridColumn: '1 / 2', gridRow: '1 / 2' }}
                    />
                    <Image
                      src="/images/IMONTI CINEMATIC UNIT LEE 5.jpg"
                      alt="Project 2"
                      fill
                      className="object-contain"
                      style={{ gridColumn: '2 / 3', gridRow: '1 / 2' }}
                    />
                    <Image
                      src="/images/loco test 7.jpg"
                      alt="Project 3"
                      fill
                      className="object-contain"
                      style={{ gridColumn: '1 / 2', gridRow: '2 / 3' }}
                    />
                    <Image
                      src="/images/loco test 2.jpg"
                      alt="Project 4"
                      fill
                      className="object-contain"
                      style={{ gridColumn: '2 / 3', gridRow: '2 / 3' }}
                    />

                    {/* Optional overlay icon */}
                    <div className="absolute top-4 right-4 z-10">
                      <Play className="h-6 w-6 text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>

                  {/* Bottom: Title & Description */}
                  <CardHeader className="p-4 text-center relative z-10">
                    <CardTitle className="text-amber-400">Photography Projects</CardTitle>
                    <CardDescription className="text-gray-400">
                      Corporate events, portraits, and artistic photography
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="p-4 relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">25+ Projects</span>
                      <Link href="/work">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-amber-500 hover:text-amber-400 hover:bg-amber-500"
                        >
                          View Gallery
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>



                <Card className="group hover-lift bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20 hover:border-amber-500 transition-all duration-300 overflow-hidden">
                  <div className="relative h-48 bg-gradient-to-br from-amber-500/20 to-gray-900/20 flex items-center justify-center">
                   <video
                    ref={videoRef}
                    src="/videos/AURORA 2024.mp4"
                    autoPlay
                    loop
                    muted={isMuted}
                    className="w-full h-full object-cover opacity-70 hover:opacity-90 transition-opacity duration-300"
                  />
                  
                  {/* Mute/Unmute button */}
                  <button
                    onClick={toggleMute}
                    className="absolute bottom-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition"
                  >
                    {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                  </button>
                    <div className="absolute top-4 right-4">
                      <Play className="h-6 w-6 text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-amber-400">Video Productions</CardTitle>
                    <CardDescription className="text-gray-400">
                      Documentaries, commercials, and cinematic content
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">40+ Videos</span>
                      <Link href="/work">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-amber-500 hover:text-amber-400 hover:bg-amber-500"
                        >
                          Watch Reel
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>

                <Card className="group hover-lift bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20 hover:border-amber-500 transition-all duration-300 overflow-hidden">
                  <div className="relative h-48 bg-gradient-to-br from-amber-500/20 to-gray-900/20 flex items-center justify-center">
                    <Palette className="h-16 w-16 text-amber-500 group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute top-4 right-4">
                      <ImageIcon className="h-6 w-6 text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-amber-400">Design Work</CardTitle>
                    <CardDescription className="text-gray-400">
                      Branding, marketing materials, and digital designs
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">60+ Designs</span>
                       <Link href="/work">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-amber-500 hover:text-amber-400 hover:bg-amber-500"
                        >
                          View Designs
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>

             {/* <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-lg p-8 border border-amber-400/20">
                <h3 className="text-2xl font-bold mb-6 text-center font-serif text-amber-400">Featured Projects</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="aspect-video bg-gradient-to-br from-amber-500/30 to-amber-500/30 rounded-lg flex items-center justify-center hover-lift">
                      <Film className="h-12 w-12 text-amber-400" />
                    </div>
                    <h4 className="font-semibold text-amber-400">Cultural Heritage Documentary</h4>
                    <p className="text-sm text-gray-400">
                      A compelling documentary showcasing Eastern Cape's rich cultural traditions and storytelling
                      heritage.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="aspect-video bg-gradient-to-br from-amber-500/30 to-amber-500/30 rounded-lg flex items-center justify-center hover-lift">
                      <Camera className="h-12 w-12 text-amber-400" />
                    </div>
                    <h4 className="font-semibold text-amber-400">Corporate Brand Campaign</h4>
                    <p className="text-sm text-gray-400">
                      Complete visual identity and marketing campaign for a leading South African business.
                    </p>
                  </div>
                </div>
              </div>*/}
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-20 bg-gradient-to-br from-black to-gray-800">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 font-serif text-amber-400">
                What Our Clients Say
              </h2>
              <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
                Don't just take our word for it. Here's what our clients have to say about working with Imonti Cinematic
                Unit.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <Card className="hover-lift bg-gradient-to-br from-gray-800 to-black border-amber-500/20 hover:border-amber-500 transition-all duration-300 relative">
                  <div className="absolute -top-4 left-6">
                    <div className="bg-amber-500 rounded-full p-2">
                      <Quote className="h-4 w-4 text-black" />
                    </div>
                  </div>
                  <CardHeader className="pt-8">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <CardDescription className="text-gray-400 leading-relaxed">
                      "The service provided was amazing the team is so patient and also the pictures they took was more
                      than what I expected working with the imont Cinematic unit was one of the experience I ever had I
                      wouldn't even hesitate to have another shoot with them🥹🥹 thank you so much 💋"
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-amber-500/30 to-gray-900/30 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-amber-400">LM</span>
                      </div>
                      <div>
                        <p className="font-semibold text-amber-400">Lihle Moeketsi</p>
                        <p className="text-sm text-gray-400">Client</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-lift bg-gradient-to-br from-gray-800 to-black border-amber-500/20 hover:border-amber-500 transition-all duration-300 relative">
                  <div className="absolute -top-4 left-6">
                    <div className="bg-amber-500 rounded-full p-2">
                      <Quote className="h-4 w-4 text-black" />
                    </div>
                  </div>
                  <CardHeader className="pt-8">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <CardDescription className="text-gray-400 leading-relaxed">
                      "I recently had the pleasure of working with IMONTI CINEMATIC UNIT, and I was blown away by their
                      professionalism, creativity, and commitment to excellence. Their mission to celebrate youth
                      creativity is truly inspiring, and it shows in their work. They are experts in photography,
                      videography, makeup artistry, and graphic design, making them a one-stop shop for all your
                      creative needs. They are also incredibly easy to work with, and they went above and beyond to
                      ensure my satisfaction. I can't recommend them highly enough!"
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-amber-500/30 to-gray-900/30 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-amber-400">ST</span>
                      </div>
                      <div>
                        <p className="font-semibold text-amber-400">Siviwe Tyali</p>
                        <p className="text-sm text-gray-400">Client</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="mb-12">
                <Card className="hover-lift bg-gradient-to-br from-gray-800 to-black border-amber-500/20 hover:border-amber-500 transition-all duration-300 relative max-w-4xl mx-auto">
                  <div className="absolute -top-4 left-6">
                    <div className="bg-amber-500 rounded-full p-2">
                      <Quote className="h-4 w-4 text-black" />
                    </div>
                  </div>
                  <CardHeader className="pt-8">
                    <div className="flex items-center gap-1 mb-4 justify-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                    <CardDescription className="text-gray-400 leading-relaxed text-center text-lg">
                      "iMonti Cinematic Unit is beyond photography nor videography, they are lifelong partners you would
                      want to keep for the milestones of your life!! I am a musician who's dream had been dying down
                      prior to having a single shoot with the ICU team and I guarantee you that my life has never been
                      the same time I see more value in my artistry and appreciate the work they do ♥️✨"
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-3 justify-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-500/30 to-yellow-500/30 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-amber-400">LF</span>
                      </div>
                      <div className="text-center">
                        <p className="font-semibold text-amber-400">Likho Fumba</p>
                        <p className="text-sm text-gray-400">Musician (Lyko_VG)</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-lg p-8 border border-amber-400/20">
                <h3 className="text-xl font-bold mb-6 text-center text-amber-400">Trusted by Amazing Clients</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
                  <div className="text-center hover-lift">
                    <div className="text-3xl font-bold text-amber-500 mb-2 animate-pulse">98%</div>
                    <p className="text-sm text-gray-400">Client Satisfaction</p>
                  </div>
                  <div className="text-center hover-lift">
                    <div
                      className="text-3xl font-bold text-amber-500 mb-2 animate-pulse"
                      style={{ animationDelay: "0.5s" }}
                    >
                      50+
                    </div>
                    <p className="text-sm text-gray-400">Happy Clients</p>
                  </div>
                  <div className="text-center hover-lift">
                    <div
                      className="text-3xl font-bold text-amber-500 mb-2 animate-pulse"
                      style={{ animationDelay: "1s" }}
                    >
                      100+
                    </div>
                    <p className="text-sm text-gray-400">Projects Delivered</p>
                  </div>
                  <div className="text-center hover-lift">
                    <div
                      className="text-3xl font-bold text-amber-400 mb-2 animate-pulse"
                      style={{ animationDelay: "1.5s" }}
                    >
                      5★
                    </div>
                    <p className="text-sm text-gray-400">Average Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="team" className="py-20 bg-gradient-to-br from-gray-800 to-black">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 font-serif text-amber-400">
                Our Creative Team
              </h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="hover-lift border-amber-400/20 hover:border-amber-400 transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-gray-900/30 to-amber-500/30 rounded-full flex items-center justify-center mx-auto mb-4 hover:from-gray-900/40 hover:to-amber-500/40 transition-all duration-300">
                      <Users className="h-10 w-10 text-amber-400" />
                    </div>
                    <CardTitle className="text-amber-400">Lindokuhle Molefe</CardTitle>
                    <CardDescription className="text-amber-500 font-semibold">Director</CardDescription>
                  </CardHeader>
                </Card>

                <Card className="hover-lift border-amber-500/20 hover:border-amber-500 transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-amber-500/30 to-gray-900/30 rounded-full flex items-center justify-center mx-auto mb-4 hover:from-amber-500/40 hover:to-gray-900/40 transition-all duration-300">
                      <Video className="h-10 w-10 text-amber-500" />
                    </div>
                    <CardTitle className="text-amber-400">Baphiwe Mali</CardTitle>
                    <CardDescription className="text-amber-500 font-semibold">Cinematographer</CardDescription>
                  </CardHeader>
                </Card>

                <Card className="hover-lift border-amber-500/20 hover:border-amber-500 transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-amber-500/30 to-gray-900/30 rounded-full flex items-center justify-center mx-auto mb-4 hover:from-amber-500/40 hover:to-gray-900/40 transition-all duration-300">
                      <Video className="h-10 w-10 text-amber-500" />
                    </div>
                    <CardTitle className="text-amber-400">Bongo Mswi</CardTitle>
                    <CardDescription className="text-amber-500 font-semibold">Cinematographer</CardDescription>
                  </CardHeader>
                </Card>

                <Card className="hover-lift border-amber-500/20 hover:border-amber-500 transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-amber-500/30 to-gray-900/30 rounded-full flex items-center justify-center mx-auto mb-4 hover:from-amber-500/40 hover:to-gray-900/40 transition-all duration-300">
                      <Video className="h-10 w-10 text-amber-500" />
                    </div>
                    <CardTitle className="text-amber-400">Luto Zongo</CardTitle>
                    <CardDescription className="text-amber-500 font-semibold">Videographer/Editor</CardDescription>
                  </CardHeader>
                </Card>

                <Card className="hover-lift border-amber-500/20 hover:border-amber-500 transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-amber-500/30 to-gray-900/30 rounded-full flex items-center justify-center mx-auto mb-4 hover:from-amber-500/40 hover:to-gray-900/40 transition-all duration-300">
                      <Camera className="h-10 w-10 text-amber-500" />
                    </div>
                    <CardTitle className="text-amber-400">Luvo Mkhize</CardTitle>
                    <CardDescription className="text-amber-500 font-semibold">Photographer/Editor</CardDescription>
                  </CardHeader>
                </Card>

                <Card className="hover-lift border-amber-500/20 hover:border-amber-500 transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-amber-500/30 to-gray-900/30 rounded-full flex items-center justify-center mx-auto mb-4 hover:from-amber-500/40 hover:to-gray-900/40 transition-all duration-300">
                      <Video className="h-10 w-10 text-amber-500" />
                    </div>
                    <CardTitle className="text-amber-400">Sibabalwe Tshoko</CardTitle>
                    <CardDescription className="text-amber-500 font-semibold">
                      Videographer/Editor (Intern)
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-black to-gray-800">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 font-serif text-amber-400">
                Market Opportunities
              </h2>

              <div className="grid md:grid-cols-3 gap-8">
                <Card className="hover-lift bg-gradient-to-br from-gray-800 to-black border-amber-500/20 hover:border-amber-500 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-center text-amber-400">Local & Authentic Content</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 text-center">
                      Leveraging Eastern Cape's rich cultural heritage for authentic storytelling.
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover-lift bg-gradient-to-br from-gray-800 to-black border-amber-500/20 hover:border-amber-500 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-center text-amber-400">Global Reach</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 text-center">
                      Expanding on platforms like podcasts, YouTube, and streaming services.
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover-lift bg-gradient-to-br from-gray-800 to-black border-amber-500/20 hover:border-amber-500 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-center text-amber-400">Collaborations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 text-center">
                      Working with local artists, musicians, and filmmakers to amplify creativity.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-center font-serif text-amber-400">
                Get In Touch
              </h2>
              <p className="text-lg text-gray-400 mb-12 text-center">
                Ready to bring your vision to life? Let's create something extraordinary together.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                {/* Contact Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-amber-400 mb-6">Contact Information</h3>

                  <div className="flex items-start gap-4 hover-lift">
                    <div className="bg-amber-500/20 rounded-full p-3">
                      <MapPin className="h-5 w-5 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-amber-400">Address</h4>
                      <p className="text-gray-400">
                        33 Church Street
                        <br />
                        East London, EC
                        <br />
                        South Africa
                      </p>
                      <a
                        href="https://maps.google.com/?q=33+Church+Street,+East+London,+EC,+South+Africa"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-2 text-amber-400 hover:text-amber-300 transition-colors duration-300 text-sm"
                      >
                        <MapPin className="h-4 w-4" />
                        View on Map
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 hover-lift">
                    <div className="bg-amber-500/20 rounded-full p-3">
                      <Phone className="h-5 w-5 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-amber-400">Phone</h4>
                      <p className="text-gray-400">078-780-3874</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 hover-lift">
                    <div className="bg-amber-500/20 rounded-full p-3">
                      <Mail className="h-5 w-5 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-amber-400">Email</h4>
                      <p className="text-gray-400">sales@imonticinematic.co.za</p>
                    </div>
                  </div>

                  {/* Social Media Links */}
                  <div className="pt-6">
                    <h4 className="font-semibold text-amber-400 mb-4">Follow Us</h4>
                    <div className="flex gap-4">
                      <a
                        href="https://shorturl.at/C70cu"
                        className="bg-blue-600/20 hover:bg-blue-600/30 rounded-full p-3 transition-all duration-300 hover:scale-110 group"
                      >
                        <Facebook className="h-5 w-5 text-blue-400 group-hover:text-blue-300" />
                      </a>
                      <a
                        href="https://shorturl.at/SYnXV"
                        className="bg-pink-600/20 hover:bg-pink-600/30 rounded-full p-3 transition-all duration-300 hover:scale-110 group"
                      >
                        <Instagram className="h-5 w-5 text-pink-400 group-hover:text-pink-300" />
                      </a>
                      <a
                        href="https://wa.me/27787803874"
                        className="bg-green-600/20 hover:bg-green-600/30 rounded-full p-3 transition-all duration-300 hover:scale-110 group"
                      >
                        <MessageCircle className="h-5 w-5 text-green-400 group-hover:text-green-300" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Call to Action */}
                <div className="bg-gradient-to-br from-gray-900/80 to-black/60 rounded-lg p-8 border border-amber-400/20">
                  <h3 className="text-xl font-semibold text-amber-400 mb-4">Ready to Start Your Project?</h3>
                  <p className="text-gray-400 mb-6">
                    Whether you need photography, videography, or graphic design services, we're here to bring your
                    vision to life with creativity and professionalism.
                  </p>
                  <div className="flex flex-col gap-4">
                    <Link href="/project">
                      <Button
                        size="lg"
                        className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black hover:from-amber-600 hover:to-yellow-600 hover:scale-105 transform transition-all duration-300 animate-pulse-glow w-full"
                      >
                        <Sparkles className="h-4 w-4 mr-2" />
                        Start Your Project
                      </Button>
                    </Link>
                    <Link href="/work">
                      <Button
                        size="lg"
                        variant="outline"
                        className="border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black hover:scale-105 transform transition-all duration-300 bg-transparent w-full"
                      >
                        View Portfolio
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-lg p-6 border border-amber-400/20 text-center">
                <h3 className="text-lg font-semibold text-amber-400 mb-4">Business Hours</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm text-gray-400">
                  <div>
                    <p className="font-semibold text-amber-400">Monday - Friday</p>
                    <p>9:00 AM - 10:00 PM</p>
                  </div>
                  <div>
                    <p className="font-semibold text-amber-400">Saturday</p>
                    <p>9:00 AM - 6:00 PM</p>
                  </div>
                  <div>
                    <p className="font-semibold text-amber-400">Sunday</p>
                    <p>9:00 AM - 12:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-amber-400/20 bg-black">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div>
                  <Image
                    src="/images/icu-logo.png"
                    alt="Imonti Cinematic Unit Logo"
                    width={32}
                    height={32}
                    className="object-contain"
                  />
                </div>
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
