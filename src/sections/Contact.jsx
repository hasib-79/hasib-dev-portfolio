
import { AlertCircle, CheckCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import Button from '../components/Button'
import { useState } from "react";
import emailjs from '@emailjs/browser'

const Contact = () => {
  // Store contact details in one array to render each contact method consistently.
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "piratehasib@gmail.com",
      href: "piratehasib@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (759) 981-544",
      href: "tel:+1759981544",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Dhaka, BD",
      href: "#",
    },
  ];

  // Keep form field values together so they can be updated and reset as a single object.
  const [formData, setformData] = useState({
    name: "",
    email: "",
    message: ""
  })

  const [isLoading, setisLoading] = useState(false);

  // Track the submission result to display the appropriate success or error feedback.
  const [submitStatus, setsubmitStatus] = useState({
    type: null, // 'success' or 'error'
    message: ""
  })

  const handleSubmit = async (e) => {
    e.preventDefault();

    setisLoading(true);
    // Clear any previous submission feedback before processing a new request.
    setsubmitStatus({ type: null, message: "" });
    try {
      // Read EmailJS credentials from environment variables rather than hardcoding them.
      const servieId = import.meta.env.VITE_EMAIJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAIJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAIJS_PUBLIC_KEY;

      // Prevent submission when the required EmailJS configuration is unavailable.
      if (!servieId || !templateId || !publicKey) {
        throw new Error(
          "EmailJS configuration is missing. Please check your environment variables."
        )
      }

      // Pass the submitted form data to the configured EmailJS template.
      await emailjs.send(
        servieId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        publicKey);

      setsubmitStatus({
        type: "success",
        message: "Message sent successfully! I'll get back to you soon."
      })

      // Clear the form after a successful submission.
      setformData({ name: "", email: "", message: "" });

    } catch (err) {
      console.log('EmailJS error:', err);
      setsubmitStatus({
        type: "error",
        message: error.text || "Failed to send message. Please try again later.",
      })
    } finally {
      // Reset the loading state after the submission handler finishes.
      setisLoading(false);
    }
  }

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Let's build{" "}
            <span className="font-serif italic font-normal text-white">
              something great.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            Have a project in mind? I'd love to hear about it. Send me a message
            and let's discuss how we can work together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="glass p-8 rounded-3xl border border-primary/30 animate-fade-in animation-delay-300">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full px-4 py-3 bg-surface rounded-xl boder border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  required
                  placeholder="Your name..."
                  value={formData.name}
                  onChange={(e) => setformData({ ...formData, name: e.target.value })}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-surface rounded-xl boder border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  id="email"
                  required
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setformData({ ...formData, email: e.target.value })}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Message
                </label>
                <textarea
                  rows={5}
                  id="message"
                  className="w-full px-4 py-3 bg-surface rounded-xl boder border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                  required
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={(e) => setformData({ ...formData, message: e.target.value })}
                />
              </div>

              <Button
                className="w-full"
                type="submit"
                size="lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>Loading...</>
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5" />
                  </>
                )}
              </Button>

              {submitStatus.type && (
                <div
                  className={`flex items-center gap-3
                     p-4 rounded-xl ${submitStatus.type === "success"
                      ? "bg-green-500/10 border border-green-500/20 text-green-400"
                      : "bg-red-500/10 border border-red-500/20 text-red-400"
                    }`}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle className="w-5 h-5 shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 shrink-0" />
                  )}
                  <p className="text-sm">{submitStatus.message}</p>
                </div>
              )}
            </form>
          </div>

          {/* Contact details are rendered from the contactInfo array. */}
          <div className="space-y-6 animate-fade-in animation-delay-400">
            <div className="glass rounded-3xl p-8">
              <h3 className="text-xl font-semibold mb-6">
                Contact Information
              </h3>
              <div className="space-y-4">
                {contactInfo.map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">
                        {item.label}
                      </div>
                      <div className="font-medium">{item.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Displays the current availability status and opportunity preferences. */}
            <div className="glass rounded-3xl p-8 border border-primary/30">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <span className="font-medium">Currently Available</span>
              </div>
              <p className="text-muted-foreground text-sm">
                I'm currently open to new opportunities and exciting projects.
                Whether you need a full-time engineer or a freelance consultant,
                let's talk!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
