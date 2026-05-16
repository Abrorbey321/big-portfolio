import { useState, useEffect } from "react";
import { ArrowDown, Github, Linkedin, ExternalLink, Download } from "lucide-react";
import { SiUpwork } from "react-icons/si";

const roles = [
  "Frontend Developer",
  "React Specialist",
  "UI/UX Enthusiast",
  "JavaScript Developer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-500/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32 flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 border border-primary/20">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Available for work
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Hi, I'm{" "}
            <span className="gradient-text">Abrorbek</span>
          </h1>

          <div className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-muted-foreground mb-6 h-12 flex items-center justify-center lg:justify-start gap-1">
            <span className="text-foreground">{displayed}</span>
            <span className="cursor-blink text-primary">|</span>
          </div>

          <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
            Frontend developer with <strong className="text-foreground">6 months</strong> of intensive internship experience.
            Passionate about crafting beautiful, performant web applications with React and modern JavaScript.
          </p>

          <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
            <a
              href="#projects"
              data-testid="cta-projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 gradient-bg text-white px-6 py-3 rounded-xl font-semibold hover-glow transition-all duration-300"
            >
              View My Work
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              data-testid="cta-contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-xl font-semibold hover:bg-secondary/80 transition-all duration-300 border border-border"
            >
              Get In Touch
            </a>
          </div>

          <div className="flex items-center gap-4 justify-center lg:justify-start">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="social-github"
              className="w-10 h-10 rounded-xl bg-secondary hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-200 border border-border"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="social-linkedin"
              className="w-10 h-10 rounded-xl bg-secondary hover:bg-[#0077B5] hover:text-white flex items-center justify-center transition-all duration-200 border border-border"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://upwork.com"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="social-upwork"
              className="w-10 h-10 rounded-xl bg-secondary hover:bg-[#14a800] hover:text-white flex items-center justify-center transition-all duration-200 border border-border"
            >
              <SiUpwork className="w-5 h-5" />
            </a>
            <a
              href="#"
              data-testid="download-cv"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
          </div>
        </div>

        <div className="flex-shrink-0 float-animate">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">
            <div className="absolute inset-0 rounded-3xl gradient-bg opacity-20 blur-2xl" />
            <div className="relative w-full h-full rounded-3xl border border-primary/20 bg-card overflow-hidden shadow-2xl glow">
              <div className="absolute inset-0 gradient-bg opacity-10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center mx-auto mb-4 text-white text-3xl font-bold shadow-lg">
                    A
                  </div>
                  <div className="font-mono text-xs text-primary bg-primary/10 rounded-lg px-3 py-2 mb-3">
                    <div className="text-muted-foreground">const dev = &#123;</div>
                    <div className="ml-2">name: <span className="text-green-400">"Abrorbek"</span>,</div>
                    <div className="ml-2">role: <span className="text-green-400">"Frontend"</span>,</div>
                    <div className="ml-2">ready: <span className="text-blue-400">true</span></div>
                    <div className="text-muted-foreground">&#125;</div>
                  </div>
                  <div className="flex gap-2 justify-center">
                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">React</span>
                    <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-full">JS</span>
                    <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full">CSS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
        data-testid="scroll-down"
      >
        <ArrowDown className="w-6 h-6" />
      </button>
    </section>
  );
}
