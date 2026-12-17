
import { ArrowRight, ChevronDown, Download } from 'lucide-react'
import { Github, Linkedin, Twitter } from 'iconoir-react'
import Button from '../components/Button'
import AnimatedBorderButton from '../components/AnimatedBorderButton'

const Hero = () => {
  // Centralize the technologies displayed in the scrolling skills marquee.
  const skills = [
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "Express.js",
    "REST API",
    "MongoDB",
    "Postman",
    "Vercel",
    "Tailwind CSS",
    "Bootstrap",
    "Figma",
    "Zustand",
    "Socket.IO",
    "Git",
    "GitHub Actions",
  ]

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image and gradient overlay provide the visual backdrop for the hero section. */}
      <div className="absolute inset-0">
        <img src='/hero-bg.jpg' alt="Hero img" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Decorative dots are positioned randomly and animated independently to create background movement. */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((item, idx) => (
          <div key={idx} className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      {/* Main hero content, including the introduction, calls to action, and profile image. */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column: Introduces the developer and provides navigation to contact and CV resources. */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Full-Stack Developer • Building Solutions That Matter
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                Turning <span className="text-primary glow-text">problems</span>
                <br />
                into practical
                <br />
                <span className="font-serif italic font-normal text-white">
                  solutions
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                Hi, I'm Hasibur Rahman — a full-stack developer who turns real-world problems into practical software solutions that simplify tasks and improve workflows.
              </p>
            </div>

            {/* CTAs */}
            <div className='flex flex-wrap gap-4 animate-fade-in animation-delay-300'>
              <Button size='lg' href="#contact">
                Contact Me <ArrowRight className='w-5 h-5' />
              </Button>
              <AnimatedBorderButton
                href="/cv/hasibur-rahman-cv.pdf"
                download="Hasibur_Rahman_CV.pdf"
              >
                <Download className="h-5 w-5" />
                Download CV
              </AnimatedBorderButton>
            </div>

            {/* Social links are generated from a list of platforms and their profile URLs. */}
            <div className='flex items-center gap-4 animate-fade-in animation-delay-400'>
              <span className='text-sm text-muted-foreground'>Follow me: </span>
              {[
                { icon: Github, href: "https://github.com/hasib-79?tab=repositories" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/hasibur-rahman-870a54435/" },
                { icon: Twitter, href: "https://x.com/Hasib788" }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target='_blank'
                  className='p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300'
                >{<social.icon className='w-5 h-5' />}
                </a>
              ))}
            </div>
          </div>

          {/* Right column: Displays the profile image and supplementary availability and experience badges. */}
          <div className='relative animate-fade-in animation-delay-300'>
            {/* Profile Image */}
            <div className='relative max-w-md mx-auto'>
              <div className='absolute inset-0 rounded-3xl bg-linear-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse' />
              <div className='relative glass rounded-3xl p-2 glow-border'>
                <img src="/profile-photo.png" alt="Hasibur Rahman" className='w-full aspect-4/5 object-cover rounded-2xl' />

                {/* Floating Badge */}
                <div className='absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float'>
                  <div className='flex items-center gap-3'>
                    <div className='w-3 h-3 bg-green-500 rounded-full animate-pulse' />
                    <span className='text-sm font-medium'>Available for work</span>
                  </div>
                </div>

                {/* Stats Badge */}
                <div className='absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500'>
                  <div className='text-2xl font-bold text-primary'>100+</div>
                  <div className='text-xs text-muted-foreground'>
                    Hours Coding
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Duplicating the skills list allows the marquee animation to scroll continuously without an empty gap. */}
        <div className='mt-20 animate-fade-in animation-delay-500'>
          <p className='text-sm text-muted-foreground mb-6 text-center'>Technologies I work with</p>
          <div className='relative overflow-hidden'>
            <div className='flex animate-marquee'>
              {[...skills, ...skills].map((skill, idx) => (
                <div className='shrink-0 px-8 py-4' key={idx}>
                  <span className='text-sm font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors'>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Provides a visual cue and anchor link for navigating to the About section. */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
        <a href="#about" className='flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group'>
          <span className='text-xs uppercase tracking-wider'>Scroll</span>
          <ChevronDown className='w-5 h-5 animate-bounce' />
        </a>
      </div>
    </section>
  )
}

export default Hero
