import { useEffect, useRef, useState } from "react";
import { Calendar, MapPin, GraduationCap, Heart } from "lucide-react";

const stats = [
  { value: "6+", label: "Months Experience" },
  { value: "8+", label: "Projects Built" },
  { value: "15+", label: "Technologies" },
  { value: "100%", label: "Dedication" },
];

const interests = ["Clean Code", "UI Design", "Open Source", "Problem Solving", "Learning", "Tech Blogs"];

export default function About() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section-padding bg-secondary/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="text-center mb-16">
            <p className="text-primary font-medium text-sm uppercase tracking-widest mb-3">Get To Know Me</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-16 h-1 gradient-bg rounded-full mx-auto" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-xl font-semibold mb-4">
                Frontend Developer & <span className="text-primary">Lifelong Learner</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm a passionate frontend developer who has just completed an intensive <strong className="text-foreground">6-month internship</strong> focused on modern web development. During this time, I built real-world projects, collaborated with experienced developers, and mastered the React ecosystem.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                My journey in web development started with a deep curiosity about how beautiful interfaces are built. Today, I transform design ideas into performant, accessible, and visually stunning web applications.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I'm now ready to take on freelance projects on <strong className="text-[#14a800]">Upwork</strong> and contribute to teams as a <strong className="text-[#0077B5]">LinkedIn</strong>-verified professional developer.
              </p>

              <div className="flex flex-col gap-3 mb-6">
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">Uzbekistan</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">6-Month Frontend Internship — 2024/2025</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <GraduationCap className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">Self-Taught & Bootcamp Graduate</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Heart className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">Passionate about React & Modern Web</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className="text-xs bg-primary/10 text-primary border border-primary/20 px-3 py-1.5 rounded-full font-medium"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {stats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`bg-card border border-border rounded-2xl p-6 text-center hover-glow transition-all duration-300 delay-${i * 100}`}
                    data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                    <div className="text-xs text-muted-foreground font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="font-mono text-sm">
                  <div className="text-muted-foreground mb-2">// My developer philosophy</div>
                  <div>
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-blue-400">philosophy</span> = [
                  </div>
                  <div className="ml-4 text-green-400">"Write clean, readable code"</div>
                  <div className="ml-4 text-green-400">"Always keep learning"</div>
                  <div className="ml-4 text-green-400">"Ship fast, iterate faster"</div>
                  <div className="ml-4 text-green-400">"User experience first"</div>
                  <div>];</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
