import { Card } from "@/components/ui/card"

const skills = [
  {
    category: "Programming",
    items: ["Python", "JavaScript", "SQL", "C", "Java"],
  },
  {
    category: "Web Development",
    items: ["Next.js", "Django", "Flask", "HTML/CSS"],
  },
  {
    category: "AI & ML",
    items: ["Deep Learning", "Computer Vision", "NLP", "YOLOv8", "TensorFlow", "PyTorch"],
  },
  {
    category: "Tools & Models",
    items: ["Git", "OpenCV", "RoBERTa", "EfficientNet", "XceptionNet"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(var(--primary-rgb),0.05),transparent_50%)] -z-10" />

      <div className="container mx-auto max-w-6xl">
        <div className="space-y-16">
          <div className="space-y-4 text-center">
            <span className="text-sm font-medium tracking-wider text-primary uppercase px-3 py-1 bg-primary/10 rounded-full inline-block">
              Skills
            </span>
            <h3 className="text-4xl md:text-6xl font-bold text-balance">Technologies & Expertise</h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skillGroup, index) => (
              <Card
                key={skillGroup.category}
                className="p-6 space-y-4 bg-card/50 backdrop-blur-sm border-2 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group animate-in fade-in slide-in-from-bottom-8"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: "backwards",
                }}
              >
                <h4 className="text-lg font-semibold text-primary group-hover:scale-105 transition-transform duration-300">
                  {skillGroup.category}
                </h4>
                <ul className="space-y-2.5">
                  {skillGroup.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-muted-foreground hover:text-foreground hover:translate-x-1 transition-all duration-200 cursor-default flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
