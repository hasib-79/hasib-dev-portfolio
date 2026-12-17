
import { Compass } from "iconoir-react"
import { Code2, Gauge, Users } from "lucide-react"

const About = () => {
  // Keep the About section's key development qualities in one data structure
  // so each highlight card can be rendered consistently.
  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description:
        "Writing clear, well-structured code with readability, reusability, and long-term maintainability in mind.",

    },
    {
      icon: Compass,
      title: "Adaptability",
      description:
        "Learning new technologies, embracing change, and adapting to evolving requirements.",
    },
    {
      icon: Users,
      title: "Teamwork",
      description: "Sharing responsibilities, exchanging ideas, and contributing to team success.",
    },
    {
      icon: Gauge,
      title: "Efficiency",
      description:
        "Streamlining development workflows to save time without compromising quality.",
    },
  ]

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column: Introduces the developer through a heading, background, and development approach. */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Engineering purposeful software
              <span className="font-serif italic font-normal text-white">
                {" "}
                to solve problems that truly matter.</span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animate-daly-200">
              <p>
                I'm a full-stack developer who believes a software should do more than simply work — it should make things easier, create better experiences, and serve a clear purpose. I enjoy bringing together thoughtful design and solid engineering to build software that people can genuinely find useful. I'm always looking for ways to improve not just what I build, but how I build it.
              </p>
              <p>
                I focus on building thoughtful web experiences, with a strong emphasis on clean interfaces, reliable functionality, and responsive user experiences. I enjoy taking a problem, breaking it down, and turning it into something people can actually use.
              </p>
              <p>
                I leverage AI-assisted development to streamline workflows, improve productivity, and work more efficiently. I bring a collaborative mindset to team environments, with an emphasis on clear communication and working toward shared goals. I'm comfortable adapting to new technologies, tools, and frameworks as project requirements evolve.
              </p>
            </div>

            <div className="glass rounded-4xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "I approach development with a willingness to learn, adapt to changing requirements, and continuously expand my technical knowledge."
              </p>
            </div>
          </div>

          {/* Right column: Displays development qualities as reusable highlight cards. */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
