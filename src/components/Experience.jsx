import { useEffect, useRef, useState } from "react";
import { Briefcase, GraduationCap, CheckCircle2, Trophy } from "lucide-react";

const timeline = [
  {
    type: "work",
    icon: Briefcase,
    title: "Frontend Developer Intern",
    organization: "Tech Startup — Remote",
    period: "Feb 2025 — May 2025",
    duration: "3 Months",
    description: "Completed an intensive 3-month frontend development internship focused on building real-world React applications.",
    achievements: [
      "Built 5+ production-ready React components used by real users",
      "Improved page load performance by 40% through code splitting and lazy loading",
      "Collaborated with UI/UX designers to implement pixel-perfect designs",
      "Participated in daily stand-ups and agile sprint planning",
      "Reviewed and merged pull requests, maintaining code quality standards",
    ],
    tags: ["React", "JavaScript", "Tailwind CSS", "Git"],
    color: "from-purple-500 to-blue-500",
  },
  {
    type: "education",
    icon: GraduationCap,
    title: "Frontend Development Bootcamp",
    organization: "Online Platform",
    period: "Oct 2024 — Jan 2025",
    duration: "4 Months",
    description: "Completed a comprehensive frontend development program covering HTML, CSS, JavaScript, and React from fundamentals to advanced concepts.",
    achievements: [
      "Mastered React hooks, state management, and component architecture",
      "Built 20+ projects from todo apps to complex dashboards",
      "Learned responsive design, accessibility, and performance optimization",
      "Studied modern JavaScript (ES6+), async programming, and APIs",
    ],
    tags: ["HTML", "CSS", "JavaScript", "React"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    type: "work",
    icon: Trophy,
    title: "Freelance Projects",
    organization: "Upwork — Independent",
    period: "May 2025 — Present",
    duration: "Ongoing",
    description: "Delivering professional frontend development services to clients worldwide through Upwork, focusing on React applications and landing pages.",
    achievements: [
      "Developed landing pages for small businesses with high conversion rates",
      "Created custom React components and UI libraries",
      "Maintained 5-star client satisfaction ratings",
      "Delivered projects on time and within budget",
    ],
    tags: ["React", "Freelance", "Client Work", "Upwork"],
    color: "from-teal-500 to-green-500",
  },
];

const certifications = [
  { name: "React Developer Certificate", issuer: "Meta / Coursera", year: "2025" },
  { name: "JavaScript Algorithms & Data Structures", issuer: "freeCodeCamp", year: "2024" },
  { name: "Responsive Web Design", issuer: "freeCodeCamp", year: "2024" },
  { name: "Git & GitHub Essentials", issuer: "Udemy", year: "2024" },
];

export default function Experience() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="text-center mb-16">
            <p className="text-primary font-medium text-sm uppercase tracking-widest mb-3">My Journey</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Experience & <span className="gradient-text">Education</span>
            </h2>
            <div className="w-16 h-1 gradient-bg rounded-full mx-auto" />
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-12">
            {timeline.map((item, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-2xl overflow-hidden hover-glow transition-all duration-300"
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`experience-card-${index}`}
              >
                <div className={`h-2 bg-gradient-to-r ${item.color}`} />
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs bg-secondary text-muted-foreground border border-border px-2 py-1 rounded-full">
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="font-bold mb-1">{item.title}</h3>
                  <p className="text-primary text-sm font-medium mb-1">{item.organization}</p>
                  <p className="text-xs text-muted-foreground mb-3">{item.period}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.description}</p>

                  <ul className="space-y-2 mb-4">
                    {item.achievements.map((ach, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        {ach}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" />
              Certifications
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {certifications.map((cert, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 bg-secondary/50 rounded-xl border border-border"
                  data-testid={`cert-${i}`}
                >
                  <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">{cert.name}</div>
                    <div className="text-xs text-muted-foreground">{cert.issuer} · {cert.year}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
