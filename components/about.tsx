export function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12">
          <div className="space-y-4 text-center max-w-3xl mx-auto">
            <span className="text-sm font-medium tracking-wider text-primary uppercase px-3 py-1 bg-primary/10 rounded-full inline-block">
              About
            </span>
            <h3 className="text-4xl md:text-6xl font-bold text-balance">Building Intelligent Systems</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p className="first-letter:text-4xl first-letter:font-bold first-letter:text-primary first-letter:mr-1 first-letter:float-left">
                I&apos;m an AI and ML engineering student at Brindavan College of Engineering, Bangalore, passionate
                about building full-stack AI systems that solve real-world problems.
              </p>
              <p>
                My work focuses on content detection, intelligent surveillance, and predictive systems using
                cutting-edge deep learning models like YOLO, RoBERTa, and EfficientNet.
              </p>
            </div>

            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                With experience in Python, Django, Next.js, and various AI frameworks including TensorFlow and PyTorch,
                I bring a comprehensive approach to AI development.
              </p>
              <p>
                I&apos;m dedicated to creating intelligent applications that leverage computer vision, NLP, and deep
                learning to make a meaningful impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
