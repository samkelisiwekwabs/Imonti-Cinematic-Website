"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Camera, Video, Palette, ArrowLeft, Send, Calendar, Users, ChevronUp } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"

export default function ProjectPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    otherProjectType: "", // Added field for custom project type
    services: [] as string[],
    timeline: "",
    description: "",
    inspiration: "",
  })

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

  const handleServiceChange = (service: string, checked: boolean) => {
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        services: [...prev.services, service],
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        services: prev.services.filter((s) => s !== service),
      }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    alert("Thank you for your inquiry! We'll get back to you within 24 hours.")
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
                {/* Removed Our Work and Profile navigation links */}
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
                Start Your Project
              </h1>
              <p className="text-lg text-white mb-10 max-w-2xl mx-auto leading-relaxed">
                Ready to bring your vision to life? Tell us about your project and let's create something extraordinary
                together.
              </p>
            </div>
          </div>
        </section>

        {/* Project Form */}
        <section className="py-20 bg-gradient-to-br from-gray-800 to-black">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Form */}
                <div className="lg:col-span-2">
                  <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20 hover:border-amber-500/40 transition-all duration-300">
                    <CardHeader>
                      <CardTitle className="text-amber-400 text-2xl">Project Details</CardTitle>
                      <CardDescription className="text-gray-400">
                        Fill out the form below and we'll get back to you within 24 hours.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Personal Information */}
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name" className="text-amber-400">
                              Full Name *
                            </Label>
                            <Input
                              id="name"
                              value={formData.name}
                              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                              className="bg-gray-800 border-gray-600 text-white focus:border-amber-400"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email" className="text-amber-400">
                              Email Address *
                            </Label>
                            <Input
                              id="email"
                              type="email"
                              value={formData.email}
                              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                              className="bg-gray-800 border-gray-600 text-white focus:border-amber-400"
                              required
                            />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="phone" className="text-amber-400">
                              Phone Number
                            </Label>
                            <Input
                              id="phone"
                              value={formData.phone}
                              onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                              className="bg-gray-800 border-gray-600 text-white focus:border-amber-400"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="company" className="text-amber-400">
                              Company/Organization
                            </Label>
                            <Input
                              id="company"
                              value={formData.company}
                              onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
                              className="bg-gray-800 border-gray-600 text-white focus:border-amber-400"
                            />
                          </div>
                        </div>

                        {/* Project Type */}
                        <div className="space-y-2">
                          <Label className="text-amber-400">Project Type *</Label>
                          <Select onValueChange={(value) => setFormData((prev) => ({ ...prev, projectType: value }))}>
                            <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                              <SelectValue placeholder="Select project type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="corporate">Corporate Event</SelectItem>
                              <SelectItem value="wedding">Wedding</SelectItem>
                              <SelectItem value="portrait">Portrait Session</SelectItem>
                              <SelectItem value="commercial">Commercial/Advertisement</SelectItem>
                              <SelectItem value="documentary">Documentary</SelectItem>
                              <SelectItem value="branding">Brand Identity</SelectItem>
                              <SelectItem value="marketing">Marketing Materials</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          {formData.projectType === "other" && (
                            <div className="mt-2">
                              <Input
                                placeholder="Please specify your project type..."
                                value={formData.otherProjectType}
                                onChange={(e) => setFormData((prev) => ({ ...prev, otherProjectType: e.target.value }))}
                                className="bg-gray-800 border-gray-600 text-white focus:border-amber-400"
                                required
                              />
                            </div>
                          )}
                        </div>

                        {/* Services */}
                        <div className="space-y-4">
                          <Label className="text-amber-400">Services Needed *</Label>
                          <div className="grid md:grid-cols-3 gap-4">
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="photography"
                                onCheckedChange={(checked) => handleServiceChange("photography", checked as boolean)}
                              />
                              <Label htmlFor="photography" className="text-white flex items-center gap-2">
                                <Camera className="h-4 w-4 text-amber-400" />
                                Photography
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="videography"
                                onCheckedChange={(checked) => handleServiceChange("videography", checked as boolean)}
                              />
                              <Label htmlFor="videography" className="text-white flex items-center gap-2">
                                <Video className="h-4 w-4 text-amber-400" />
                                Videography
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="design"
                                onCheckedChange={(checked) => handleServiceChange("design", checked as boolean)}
                              />
                              <Label htmlFor="design" className="text-white flex items-center gap-2">
                                <Palette className="h-4 w-4 text-amber-400" />
                                Graphic Design
                              </Label>
                            </div>
                          </div>
                        </div>

                        {/* Timeline */}
                        <div className="space-y-2">
                          <Label className="text-amber-400">Timeline</Label>
                          <Select onValueChange={(value) => setFormData((prev) => ({ ...prev, timeline: value }))}>
                            <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                              <SelectValue placeholder="Select timeline" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="asap">ASAP</SelectItem>
                              <SelectItem value="1-week">Within 1 week</SelectItem>
                              <SelectItem value="2-weeks">Within 2 weeks</SelectItem>
                              <SelectItem value="1-month">Within 1 month</SelectItem>
                              <SelectItem value="flexible">Flexible</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Project Description */}
                        <div className="space-y-2">
                          <Label htmlFor="description" className="text-amber-400">
                            Project Description *
                          </Label>
                          <Textarea
                            id="description"
                            value={formData.description}
                            onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                            placeholder="Tell us about your project, goals, and any specific requirements..."
                            className="bg-gray-800 border-gray-600 text-white focus:border-amber-400 min-h-[120px]"
                            required
                          />
                        </div>

                        {/* Inspiration */}
                        <div className="space-y-2">
                          <Label htmlFor="inspiration" className="text-amber-400">
                            Inspiration & References
                          </Label>
                          <Textarea
                            id="inspiration"
                            value={formData.inspiration}
                            onChange={(e) => setFormData((prev) => ({ ...prev, inspiration: e.target.value }))}
                            placeholder="Share any inspiration, reference links, or style preferences..."
                            className="bg-gray-800 border-gray-600 text-white focus:border-amber-400"
                          />
                        </div>

                        <Button
                          type="submit"
                          size="lg"
                          className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-black hover:from-amber-600 hover:to-yellow-600 hover:scale-105 transform transition-all duration-300"
                        >
                          <Send className="h-4 w-4 mr-2" />
                          Submit Project Inquiry
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Contact Info */}
                  <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20">
                    <CardHeader>
                      <CardTitle className="text-amber-400">Get In Touch</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-amber-500/20 rounded-full p-2">
                          <Calendar className="h-4 w-4 text-amber-400" />
                        </div>
                        <div>
                          <p className="text-white font-semibold">Quick Response</p>
                          <p className="text-gray-400 text-sm">Within 24 hours</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="bg-amber-500/20 rounded-full p-2">
                          <Users className="h-4 w-4 text-amber-400" />
                        </div>
                        <div>
                          <p className="text-white font-semibold">Free Consultation</p>
                          <p className="text-gray-400 text-sm">Discuss your vision</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Process */}
                  <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20">
                    <CardHeader>
                      <CardTitle className="text-amber-400">Our Process</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-amber-500 rounded-full w-6 h-6 flex items-center justify-center text-black text-sm font-bold">
                          1
                        </div>
                        <div>
                          <p className="text-white font-semibold">Consultation</p>
                          <p className="text-gray-400 text-sm">We discuss your vision and requirements</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-amber-500 rounded-full w-6 h-6 flex items-center justify-center text-black text-sm font-bold">
                          2
                        </div>
                        <div>
                          <p className="text-white font-semibold">Planning</p>
                          <p className="text-gray-400 text-sm">We create a detailed project plan</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-amber-500 rounded-full w-6 h-6 flex items-center justify-center text-black text-sm font-bold">
                          3
                        </div>
                        <div>
                          <p className="text-white font-semibold">Production</p>
                          <p className="text-gray-400 text-sm">We bring your vision to life</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-amber-500 rounded-full w-6 h-6 flex items-center justify-center text-black text-sm font-bold">
                          4
                        </div>
                        <div>
                          <p className="text-white font-semibold">Delivery</p>
                          <p className="text-gray-400 text-sm">You receive your final content</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Alternative Contact */}
                  <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-amber-500/20">
                    <CardHeader>
                      <CardTitle className="text-amber-400">Prefer to Call?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-400 mb-4">Speak directly with our team to discuss your project.</p>
                      <div className="space-y-2">
                        <p className="text-white font-semibold">078-780-3874</p>
                        <p className="text-amber-400">sales@imonticinematic.co.za</p>
                      </div>
                    </CardContent>
                  </Card>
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

        {/* Scroll to Top Button */}
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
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
