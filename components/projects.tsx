import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "Smart Wildlife Detection System",
    description:
      "An intelligent surveillance system using YOLOv8 to detect harmful wild animals with mobile notifications and a web interface showing detected animal details in real-time.",
    image: "/wildlife-detection-system-with-camera-surveillance.jpg",
    tags: ["Python", "YOLOv8", "Django", "OpenCV", "JavaScript"],
    date: "July 2025",
    githubUrl: "https://github.com/Kif30",
  },
  {
    title: "AI Content Detection System",
    description:
      "AI-Generated Content Classifier that detects whether text, image, audio, or video is AI-generated or human-generated with a user-friendly interface for uploads and real-time results.",
    image: "/ai-content-detection-interface-with-neural-network.jpg",
    tags: ["Python", "PyTorch", "Next.js", "RoBERTa", "EfficientNet-B4", "XceptionNet"],
    date: "november 2025",
    githubUrl: "https://github.com/Kif30",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent -z-10" />

      <div className="container mx-auto max-w-7xl">
        <div className="space-y-16">
          <div className="space-y-4 text-center max-w-3xl mx-auto">
            <span className="text-sm font-medium tracking-wider text-primary uppercase px-3 py-1 bg-primary/10 rounded-full inline-block">
              Projects
            </span>
            <h3 className="text-4xl md:text-6xl font-bold text-balance">Featured Work</h3>
            <p className="text-lg text-muted-foreground text-balance">
              AI-powered projects showcasing expertise in computer vision, deep learning, and full-stack development.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className="overflow-hidden group bg-card/50 backdrop-blur-sm border-2 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 animate-in fade-in slide-in-from-bottom-8"
                style={{
                  animationDelay: `${index * 150}ms`,
                  animationFillMode: "backwards",
                }}
              >
                <div className="relative h-72 overflow-hidden bg-secondary">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button
                      size="sm"
                      className="bg-background/80 backdrop-blur-sm hover:bg-primary text-foreground hover:text-primary-foreground"
                      asChild
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="p-8 space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="text-2xl font-bold leading-tight">{project.title}</h4>
                      <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded whitespace-nowrap">
                        {project.date}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary font-medium border border-primary/20 hover:bg-primary/20 transition-colors duration-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    className="w-full gap-2 bg-transparent hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 group/btn"
                    asChild
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 group-hover/btn:rotate-12 transition-transform duration-300" />
                      View on GitHub
                      <ExternalLink className="h-3 w-3 ml-auto group-hover/btn:translate-x-1 transition-transform duration-300" />
                    </a>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
