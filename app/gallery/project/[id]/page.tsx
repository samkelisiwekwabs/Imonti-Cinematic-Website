import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, User } from "lucide-react"
import GallerySlider from "./GallerySlider" // client component

// Projects data (same as in WorkPage)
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

// Tell Next.js which pages to statically export
export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id.toString(),
  }))
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const projectId = parseInt(params.id, 10)
  const project = projects.find((p) => p.id === projectId)

  if (!project) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <p>Project not found</p>
        <Link href="/work">
          <Button className="mt-4">Back to Work</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <h1 className="text-3xl text-amber-400 font-bold mb-4">{project.title}</h1>
        <p className="text-gray-400 mb-6">{project.description}</p>

        <div className="flex items-center justify-between mb-6 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" /> {project.date}
          </div>
          <div className="flex items-center gap-2">
            <User className="h-4 w-4" /> {project.author}
          </div>
        </div>

        {/* Client-side gallery/video/design */}
        <GallerySlider project={project} />

        <Link href="/work">
          <Button
            variant="outline"
            className="mt-6 flex items-center gap-2 text-amber-400 hover:bg-amber-500/10"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Work
          </Button>
        </Link>
      </div>
    </div>
  )
}
