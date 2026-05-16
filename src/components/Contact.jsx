import { useEffect, useRef, useState } from "react";
import { Mail, Github, Linkedin, MapPin, Send, MessageSquare } from "lucide-react";
import { SiUpwork, SiTelegram } from "react-icons/si";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "abrorbekahmadjanov@gmail.com",
    href: "mailto:abrorbekahmadjanov@gmail.com",
    color: "#EA4335",
    bg: "from-red-500 to-orange-500",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/abrorbek",
    href: "https://linkedin.com",
    color: "#0077B5",
    bg: "from-blue-600 to-blue-400",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/abrorbek",
    href: "https://github.com/repos?q=owner%3A%40me",
    color: "#ffffff",
    bg: "from-gray-700 to-gray-600",
  },
  {
    icon: SiUpwork,
    label: "Upwork",
    value: "upwork.com/freelancers/abrorbek",
    href: "https://upwork.com",
    color: "#14a800",
    bg: "from-green-600 to-green-400",
  },
  {
    icon: SiTelegram,
    label: "Telegram",
    value: "@abrorbek_dev",
    href: "@777159776",
    color: "#2AABEE",
    bg: "from-cyan-500 to-blue-500",
  },
];

export default function Contact() {
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 3000);
    }, 1200);
  };

  return (
    <section id="contact" className="section-padding bg-secondary/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="text-center mb-16">
            <p className="text-primary font-medium text-sm uppercase tracking-widest mb-3">Let's Talk</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <div className="w-16 h-1 gradient-bg rounded-full mx-auto mb-6" />
            <p className="text-muted-foreground max-w-md mx-auto text-sm">
              I'm available for freelance projects and full-time opportunities. Let's build something amazing together!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <h3 className="font-bold text-lg mb-2">Connect With Me</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Reach out through any of these platforms. I typically respond within 24 hours.
              </p>

              <div className="space-y-3">
                {contacts.map((contact) => (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`contact-${contact.label.toLowerCase()}`}
                    className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl hover:border-primary/40 hover-glow transition-all duration-300 group"
                  >
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${contact.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <contact.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm">{contact.label}</div>
                      <div className="text-xs text-muted-foreground truncate">{contact.value}</div>
                    </div>
                    <div className="text-muted-foreground group-hover:text-primary transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-6 p-4 bg-card border border-primary/20 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm font-medium">Available for Work</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Currently open to freelance projects and full-time frontend developer positions.
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                Send a Message
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                Have a project in mind? Drop me a message and let's discuss!
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5" htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    data-testid="input-name"
                    className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    data-testid="input-email"
                    className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="I'd like to discuss a project..."
                    data-testid="input-message"
                    className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading" || status === "success"}
                  data-testid="button-submit"
                  className={`w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold transition-all duration-200 ${
                    status === "success"
                      ? "bg-green-500 text-white"
                      : "gradient-bg text-white hover:opacity-90 disabled:opacity-50"
                  }`}
                >
                  {status === "idle" && <><Send className="w-4 h-4" /> Send Message</>}
                  {status === "loading" && (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                  )}
                  {status === "success" && <>Message Sent! I'll reply soon</>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
