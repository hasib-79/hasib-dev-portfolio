
import { Github, Linkedin, Twitter } from 'iconoir-react'

// Centralize social profile details for consistent rendering across the footer.
const socialLinks = [
    { icon: Github, href: "https://github.com/hasib-79?tab=repositories", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/hasibur-rahman-870a54435/", label: "LinkedIn" },
    { icon: Twitter, href: "https://x.com/Hasib788", label: "Twitter" },
];

// Define the internal navigation links displayed in the footer.
const footerLinks = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
];

const Footer = () => {
    // Keep the copyright year up to date automatically.
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-12 border-t border-border">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Logo & Copyright */}
                    <div className="text-center md:text-left">
                        <a href="#" target='_blank' className="text-xl font-bold tracking-tight">
                            HR<span className="text-primary">.</span>
                        </a>
                        <p className="text-sm text-muted-foreground mt-2">
                            © {currentYear} Hasibur Rahman. All rights reserved.
                        </p>
                    </div>

                    {/* Render internal navigation links from the shared link list. */}
                    <nav className="flex flex-wrap justify-center gap-6">
                        {footerLinks.map((link, idx) => (
                            <a
                                key={idx}
                                href={link.href}
                                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Render social profiles with their corresponding icons and accessible labels. */}
                    <div className="flex items-center gap-4">
                        {socialLinks.map((social, idx) => (
                            <a
                                key={idx}
                                href={social.href}
                                target='_blank'
                                aria-label={social.label}
                                className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
                            >
                                <social.icon className="w-5 h-5" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer
