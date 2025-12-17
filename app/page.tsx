import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Projects } from "@/components/projects"
import { Skills } from "@/components/skills"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"
import { FloatingObjects } from "@/components/floating-objects"
import { CursorGlow } from "@/components/cursor-glow"

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <FloatingObjects />
      <CursorGlow />
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>
    </main>
  )
}
