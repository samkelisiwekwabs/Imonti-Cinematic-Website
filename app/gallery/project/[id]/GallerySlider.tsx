"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"

interface Project {
  type: string
  images?: string[]
  video?: string
  image?: string
  title: string
}

export default function GallerySlider({ project }: { project: Project }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const prevImage = () =>
    setCurrentIndex((currentIndex - 1 + (project.images?.length || 1)) % (project.images?.length || 1))
  const nextImage = () =>
    setCurrentIndex((currentIndex + 1) % (project.images?.length || 1))

  if (project.type === "gallery" && project.images) {
    return (
      <div className="relative w-full h-[500px] bg-gray-900">
        <Image
          src={project.images[currentIndex]}
          alt={`Slide ${currentIndex + 1}`}
          fill
          className="object-contain"
        />
        <button
          onClick={prevImage}
          className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/50 p-2 rounded-full hover:bg-black/70"
        >
          <ChevronLeft className="h-6 w-6 text-white" />
        </button>
        <button
          onClick={nextImage}
          className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/50 p-2 rounded-full hover:bg-black/70"
        >
          <ChevronRight className="h-6 w-6 text-white" />
        </button>
      </div>
    )
  }

  if (project.type === "video" && project.video) {
    return (
      <div className="relative w-full h-[500px] bg-gray-900">
        <video
          src={project.video}
          controls
          autoPlay
          loop
          muted
          className="w-full h-full object-contain"
        />
        <div className="absolute top-2 left-2 flex items-center gap-2 text-white">
          <Play className="h-5 w-5" /> Video
        </div>
      </div>
    )
  }

  if (project.type === "design" && project.image) {
    return (
      <div className="relative w-full h-[500px] bg-gray-900">
        <Image src={project.image} alt={project.title} fill className="object-contain" />
      </div>
    )
  }

  return null
}
