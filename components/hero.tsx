import { Button } from "@/components/ui/button"
import { ArrowRight, Github, Mail, Phone } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-sm font-medium tracking-wider text-accent uppercase px-3 py-1 bg-accent/10 rounded-full border border-accent/30">
                AI & ML Engineer
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-balance tracking-tight bg-gradient-to-br from-foreground via-primary to-accent bg-clip-text text-transparent font-sans">
              Syed Akif
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl text-balance leading-relaxed">
              Building intelligent full-stack AI systems with computer vision, deep learning, and modern web
              technologies.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button
              size="lg"
              className="gap-2 group relative overflow-hidden px-8 py-6 text-base hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
              asChild
            >
              <a href="#projects">
                <span className="relative z-10">View Projects</span>
                <ArrowRight className="h-5 w-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-6 text-base hover:bg-tertiary hover:text-tertiary-foreground hover:border-tertiary transition-all duration-300 bg-transparent"
              asChild
            >
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>

          <div className="flex items-center gap-6 pt-4">
            <a
              href="https://github.com/Kif30"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300 group"
            >
              <div className="p-2 rounded-full border border-border group-hover:border-primary group-hover:bg-primary/10 transition-all duration-300">
                <Github className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                GitHub
              </span>
            </a>
            <a
              href="tel:+919590384203"
              className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors duration-300 group"
            >
              <div className="p-2 rounded-full border border-border group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300">
                <Phone className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Phone
              </span>
            </a>
            <a
              href="mailto:syedakif203@gmail.com"
              className="flex items-center gap-2 text-muted-foreground hover:text-tertiary transition-colors duration-300 group"
            >
              <div className="p-2 rounded-full border border-border group-hover:border-tertiary group-hover:bg-tertiary/10 transition-all duration-300">
                <Mail className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Email
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div
        className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] -z-10 animate-pulse"
        style={{ animationDelay: "1s" }}
      />
    </section>
  )
}
