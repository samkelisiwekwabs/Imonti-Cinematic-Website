"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Camera,
  Video,
  Palette,
  ArrowLeft,
  Users,
  Award,
  Globe,
  Target,
  TrendingUp,
  Building,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Star,
  Briefcase,
  ChevronUp,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"

export default function ProfilePage() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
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
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400 bg-clip-text text-transparent mb-6 font-serif">
                    About Us
                  </h1>
                  <p className="text-lg text-white mb-8 leading-relaxed">
                    Discover the story behind Imonti Cinematic Unit - a dynamic team of creative professionals
                    transforming visions into captivating visual experiences since 2018.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 px-4 py-2">
                      <Building className="h-4 w-4 mr-2" />
                      Est. 2018
                    </Badge>
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 px-4 py-2">
                      <Users className="h-4 w-4 mr-2" />9 Team Members
                    </Badge>
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 px-4 py-2">
                      <MapPin className="h-4 w-4 mr-2" />
                      East London, EC
                    </Badge>
                  </div>
                </div>
                <div className="relative">
                  <div className="bg-gradient-to-br from-amber-500/20 to-gray-900/20 rounded-lg p-8 border border-amber-500/30">
                    <div className="text-center">
                      <Image
                        src="/images/icu-logo.png"
                        alt="Imonti Cinematic Unit Logo"
                        width={120}
                        height={120}
                        className="mx-auto mb-6 object-contain drop-shadow-2xl"
                      />
                      <h2 className="text-2xl font-bold text-amber-400 mb-2">Imonti Cinematic Unit</h2>
                      <p className="text-gray-400">Professional Creative Services</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Company Overview */}
        <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Mission & Vision */}
                <div className="space-y-8">
                  <Card className="hover-lift bg-gradient-to-br from-gray-900/80 to-black/60 border border-amber-500/30 hover:border-amber-400/60 transition-all duration-500">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-amber-400">
                        <Target className="h-5 w-5" />
                        Our Mission
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-white leading-relaxed">
                        Our mandate is to produce high-quality, culturally significant content that engages audiences on
                        a global scale. We are committed to narrating distinctive stories that not only entertain but
                        also enlighten and inspire, celebrating the rich heritage of South Africa while pushing the
                        boundaries of creative expression.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="hover-lift bg-gradient-to-br from-gray-900/80 to-black/60 border border-amber-500/30 hover:border-amber-400/60 transition-all duration-500">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-amber-400">
                        <Globe className="h-5 w-5" />
                        Our Vision
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-white leading-relaxed">
                        We envision Imonti Cinematic Unit as a distinguished entity in the cinematic landscape,
                        celebrated for our groundbreaking storytelling and relentless pursuit of excellence. We aim to
                        be the premier creative partner for clients seeking authentic, impactful visual content.
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Company Stats */}
                <div className="space-y-8">
                  <Card className="hover-lift bg-gradient-to-br from-gray-900/80 to-black/60 border border-amber-500/30">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-amber-400">
                        <TrendingUp className="h-5 w-5" />
                        Company Growth
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <span className="text-white">Team Size</span>
                          <div className="flex items-center gap-2">
                            <span className="text-gray-400">1 → 9</span>
                            <span className="text-amber-400 font-bold">+800%</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-white">Years in Business</span>
                          <span className="text-amber-400 font-bold">6+ Years</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-white">Projects Completed</span>
                          <span className="text-amber-400 font-bold">100+</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-white">Client Satisfaction</span>
                          <div className="flex items-center gap-1">
                            <span className="text-amber-400 font-bold">98%</span>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover-lift bg-gradient-to-br from-gray-900/80 to-black/60 border border-amber-500/30">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-amber-400">
                        <Award className="h-5 w-5" />
                        Core Values
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <div className="bg-amber-500/20 rounded-full p-1">
                            <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                          </div>
                          <div>
                            <h4 className="text-white font-semibold">Excellence</h4>
                            <p className="text-gray-400 text-sm">Uncompromising quality in every project</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="bg-amber-500/20 rounded-full p-1">
                            <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                          </div>
                          <div>
                            <h4 className="text-white font-semibold">Authenticity</h4>
                            <p className="text-gray-400 text-sm">Genuine storytelling that resonates</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="bg-amber-500/20 rounded-full p-1">
                            <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                          </div>
                          <div>
                            <h4 className="text-white font-semibold">Innovation</h4>
                            <p className="text-gray-400 text-sm">Pushing creative boundaries</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="bg-amber-500/20 rounded-full p-1">
                            <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                          </div>
                          <div>
                            <h4 className="text-white font-semibold">Collaboration</h4>
                            <p className="text-gray-400 text-sm">Partnership-driven approach</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-20 bg-gradient-to-br from-gray-800 to-black">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 font-serif text-amber-400">
                Our Expertise
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <Card className="text-center hover-lift bg-gradient-to-br from-gray-800 to-black border-amber-500/20 hover:border-amber-500 transition-all duration-300">
                  <CardHeader>
                    <div className="bg-amber-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <Camera className="h-8 w-8 text-amber-500" />
                    </div>
                    <CardTitle className="text-amber-400">Photography</CardTitle>
                    <CardDescription className="text-gray-400">
                      Professional photography services for all occasions
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-400 space-y-2">
                      <li>• Corporate Events</li>
                      <li>• Portrait Sessions</li>
                      <li>• Wedding Photography</li>
                      <li>• Commercial Shoots</li>
                      <li>• Artistic Projects</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="text-center hover-lift bg-gradient-to-br from-gray-800 to-black border-amber-500/20 hover:border-amber-500 transition-all duration-300">
                  <CardHeader>
                    <div className="bg-amber-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <Video className="h-8 w-8 text-amber-500" />
                    </div>
                    <CardTitle className="text-amber-400">Videography</CardTitle>
                    <CardDescription className="text-gray-400">
                      Cinematic video production and storytelling
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-400 space-y-2">
                      <li>• Documentary Films</li>
                      <li>• Commercial Videos</li>
                      <li>• Event Coverage</li>
                      <li>• Music Videos</li>
                      <li>• Corporate Content</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="text-center hover-lift bg-gradient-to-br from-gray-800 to-black border-amber-500/20 hover:border-amber-500 transition-all duration-300">
                  <CardHeader>
                    <div className="bg-amber-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <Palette className="h-8 w-8 text-amber-500" />
                    </div>
                    <CardTitle className="text-amber-400">Graphic Design</CardTitle>
                    <CardDescription className="text-gray-400">
                      Creative design solutions for digital and print
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-gray-400 space-y-2">
                      <li>• Brand Identity</li>
                      <li>• Marketing Materials</li>
                      <li>• Digital Graphics</li>
                      <li>• Print Design</li>
                      <li>• Logo Design</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-20 bg-gradient-to-br from-black to-gray-800">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 font-serif text-amber-400">
                Leadership Team
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Card className="hover-lift bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20 hover:border-amber-500 transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-amber-500/30 to-gray-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Briefcase className="h-10 w-10 text-amber-400" />
                    </div>
                    <CardTitle className="text-amber-400">Lindokuhle Molefe</CardTitle>
                    <CardDescription className="text-amber-500 font-semibold">Director & Founder</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 text-sm text-center">
                      Visionary leader driving the company's creative direction and strategic growth since 2018.
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover-lift bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20 hover:border-amber-500 transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-amber-500/30 to-gray-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Video className="h-10 w-10 text-amber-400" />
                    </div>
                    <CardTitle className="text-amber-400">Baphiwe Mali</CardTitle>
                    <CardDescription className="text-amber-500 font-semibold">Lead Cinematographer</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 text-sm text-center">
                      Master of visual storytelling, bringing cinematic excellence to every project.
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover-lift bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20 hover:border-amber-500 transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-amber-500/30 to-gray-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Camera className="h-10 w-10 text-amber-400" />
                    </div>
                    <CardTitle className="text-amber-400">Luvo Mkhize</CardTitle>
                    <CardDescription className="text-amber-500 font-semibold">Lead Photographer</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 text-sm text-center">
                      Capturing moments with artistic precision and technical expertise.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Company Information */}
        <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 font-serif text-amber-400">
                Company Information
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="hover-lift bg-gradient-to-br from-gray-900/80 to-black/60 border border-amber-500/30">
                  <CardHeader>
                    <CardTitle className="text-amber-400">Contact Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-amber-400" />
                      <div>
                        <p className="text-white font-semibold">Address</p>
                        <p className="text-gray-400">33 Church Street, East London, EC</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-amber-400" />
                      <div>
                        <p className="text-white font-semibold">Phone</p>
                        <p className="text-gray-400">078-780-3874</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-amber-400" />
                      <div>
                        <p className="text-white font-semibold">Email</p>
                        <p className="text-gray-400">sales@imonticinematic.co.za</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-lift bg-gradient-to-br from-gray-900/80 to-black/60 border border-amber-500/30">
                  <CardHeader>
                    <CardTitle className="text-amber-400">Business Hours</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-amber-400" />
                      <div>
                        <p className="text-white font-semibold">Monday - Friday</p>
                        <p className="text-gray-400">9:00 AM - 10:00 PM</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-amber-400" />
                      <div>
                        <p className="text-white font-semibold">Saturday</p>
                        <p className="text-gray-400">9:00 AM - 6:00 PM</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-amber-400" />
                      <div>
                        <p className="text-white font-semibold">Sunday</p>
                        <p className="text-gray-400">9:00 AM - 12:00 PM</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-to-br from-gray-800 to-black">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 font-serif text-amber-400">Ready to Work With Us?</h2>
              <p className="text-lg text-gray-400 mb-8">
                Let's discuss how we can bring your creative vision to life with our professional services.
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
                <Link href="/work">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-amber-400 text-amber-400 hover:bg-amber-500 hover:text-black hover:scale-105 transform transition-all duration-300 bg-transparent"
                  >
                    View Our Work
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

        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 bg-amber-500 hover:bg-amber-600 text-black p-3 rounded-full shadow-lg hover:scale-110 transform transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ChevronUp className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  )
}
