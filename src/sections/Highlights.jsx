
import {
  ChevronLeft,
  ChevronRight,
  MessageSquareText,
  Music2,
  FilePenLine,
  Blocks,
  Users,
  Bot,
  ShieldCheck,
} from "lucide-react"
import { useState } from "react";

const Highlights = () => {
  // Track which highlight is currently displayed in the carousel.
  const [activeIdx, setactiveIdx] = useState(0);

  // Move to the next highlight, returning to the first item after the last one.
  const next = () => {
    setactiveIdx((prev) => (prev + 1) % highlights.length);
  }

  // Move to the previous highlight, wrapping around to the last item when necessary.
  const previous = () => {
    setactiveIdx((prev) => (prev - 1 + highlights.length) % highlights.length);
  }

  // Keep highlight content together so the same card layout can display each item.
  const highlights = [
    {
      number: "01",
      icon: Blocks,
      headline: "Purpose-Driven Development",
      title: "Good software isn't just about what it can do, but how well it serves the people using it.",
      description:
        "I approach development by considering the purpose behind each feature, how people will interact with it, and whether it makes their experience simpler or more useful.",
      focus: "User-Centered Thinking",
    },

    {
      number: "02",
      icon: Users,
      headline: "Collaborative Development",
      title: "Strong teamwork comes from clear communication, shared responsibilities, and respect for different perspectives.",
      description:
        "I value open communication, exchanging ideas, and giving and receiving constructive feedback throughout development. Sharing responsibilities and working together helps keep everyone aligned and move projects toward a common goal.",
      focus: "Teamwork & Communication",
    },

    {
      number: "03",
      icon: Bot,
      headline: "AI-Assisted Development",
      title: "AI tools accelerate development and improve productivity.",
      description:
        "I use AI-assisted tools to support my development workflow, assist with implementation, and streamline repetitive tasks. I evaluate their suggestions, verify the results, and apply my own understanding to maintain control over the code I write.",
      focus: "Smarter Development Workflow",
    },

    {
      number: "04",
      icon: ShieldCheck,
      headline: "Security-Conscious Development",
      title: "Security should be considered throughout development, not added as an afterthought.",
      description:
        "I pay attention to security when handling user data, managing authentication, and building application features. I follow practices such as validating inputs, protecting sensitive information, and enforcing access controls to help keep applications and user data secure.",
      focus: "Secure Development Practices",
    },
  ];

  return (
    <section id="highlights" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2
       w-200 h-200 bg-primary/5
        rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
      />
      <div
        className="container mx-auto 
        px-6 relative z-10"
      >
        {/* Section Header */}
        <div
          className="text-center max-w-3xl 
        mx-auto mb-16"
        >
          <span
            className="text-secondary-foreground 
          text-sm font-medium tracking-wider 
          uppercase animate-fade-in"
          >
            MORE THAN JUST CODE
          </span>
          <h2
            className="text-4xl md:text-5xl 
          font-bold mt-4 mb-6 animate-fade-in 
          animation-delay-100 text-secondary-foreground leading-12 md:leading-16"
          >
            Thinking beyond the interface{" "}
            <span
              className="font-serif italic 
            font-normal text-white"
            >
              to build something meaningful.
            </span>
          </h2>
        </div>

        {/* Highlights Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Render the currently selected highlight using a shared card layout. */}
            <div
              key={highlights[activeIdx].number}
              className="glass rounded-3xl p-8 md:p-12 glow-border animate-fade-in animation-delay-200"
            >
              {/* Top Row */}
              <div className="flex items-start justify-between gap-6 mb-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    {(() => {
                      const Icon = highlights[activeIdx].icon;
                      return <Icon className="w-6 h-6 text-primary" />;
                    })()}
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium">
                      {highlights[activeIdx].headline}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      More Than Just Code
                    </p>
                  </div>
                </div>

                <span className="text-4xl md:text-5xl font-bold text-primary/10 leading-none">
                  {highlights[activeIdx].number}
                </span>
              </div>

              {/* Problem */}
              <div className="max-w-3xl">
                <h3 className="text-2xl md:text-4xl font-bold leading-tight mb-6">
                  {highlights[activeIdx].title}
                </h3>

                <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                  {highlights[activeIdx].description}
                </p>
              </div>

              {/* Project */}
              <div className="mt-10 pt-6 border-t border-border/60 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Key Idea
                </span>

                <span className="px-4 py-2 rounded-full bg-surface border border-border/60 text-sm font-medium text-primary">
                  {highlights[activeIdx].focus}
                </span>
              </div>
            </div>
          </div>

          {/* Carousel Navigation */}
          <div className="flex items-center justify-center gap-5 mt-8">
            <button
              onClick={previous}
              aria-label="Previous problem"
              className="w-11 h-11 rounded-full glass flex items-center justify-center hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {/* Each indicator selects the corresponding highlight directly. */}
              {highlights.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setactiveIdx(idx)}
                  aria-label={`Go to problem ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${idx === activeIdx
                    ? "w-8 bg-primary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next problem"
              className="w-11 h-11 rounded-full glass flex items-center justify-center hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section >
  )
}

export default Highlights
