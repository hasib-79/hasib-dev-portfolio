
import { Menu, X } from "lucide-react"
import Button from "../components/Button"
import { useEffect, useState } from "react";

// Keep navigation destinations and labels consistent across desktop and mobile menus.
const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#highlights", label: "Highlights" }
]

const Navbar = () => {
  const [isMobileMenuOpen, setisMobileMenuOpen] = useState(false);
  const [isScrolled, setisScrolled] = useState(false);

  useEffect(() => {
    // Update the header's appearance when the page is scrolled beyond the threshold.
    const handleScroll = () => {
      setisScrolled(window.scrollY > 50);
    }

    window.addEventListener("scroll", handleScroll);

    // Remove the listener when the component unmounts to prevent unnecessary event handling.
    return () => window.removeEventListener("scroll", handleScroll);
  }, [])


  return (
    <header className={`fixed top-0 left-0 right-0 transition-all duration-500 ${isScrolled ? "glass-strong py-3" : "bg-transparent py-5"} z-50`}>
      <nav className="container mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tight hover:text-primary">
          HR<span className="text-primary">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
            {navLinks.map((link, idx) => (
              <a key={idx} href={link.href} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Button size="sm" href="#contact">Contact Me</Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 text-foreground cursor-pointer" onClick={() => setisMobileMenuOpen((prev) => !prev)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-strong animate-fade-in">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {/* Reuse the same navigation links and close the menu after a selection. */}
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={() => setisMobileMenuOpen(false)}
                className="text-lg text-muted-foreground hover:text-foreground py-2">
                {link.label}
              </a>
            ))}

            <Button onClick={() => setisMobileMenuOpen(false)} href="#contact">Contact Me</Button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
