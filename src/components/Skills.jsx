import { useEffect, useRef, useState } from "react";
import {
  SiReact, SiJavascript, SiHtml5, SiTailwindcss,
  SiGit, SiGithub, SiNodedotjs, SiTypescript, SiFigma,
  SiVite, SiNextdotjs, SiRedux, SiFirebase, SiVercel
} from "react-icons/si";

function CssIcon({ className, style }) {
  return (
    <span className={className} style={{ ...style, fontWeight: 700, fontSize: "0.65rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
      CSS3
    </span>
  );
}

const skills = [
  { name: "React.js", level: 85, icon: SiReact, color: "#61DAFB", category: "Frontend" },
  { name: "JavaScript", level: 88, icon: SiJavascript, color: "#F7DF1E", category: "Frontend" },
  { name: "HTML5", level: 95, icon: SiHtml5, color: "#E34F26", category: "Frontend" },
  { name: "CSS3", level: 90, icon: CssIcon, color: "#1572B6", category: "Frontend" },
  { name: "Tailwind CSS", level: 87, icon: SiTailwindcss, color: "#06B6D4", category: "Styling" },
  { name: "TypeScript", level: 65, icon: SiTypescript, color: "#3178C6", category: "Frontend" },
  { name: "Git", level: 82, icon: SiGit, color: "#F05032", category: "Tools" },
  { name: "GitHub", level: 85, icon: SiGithub, color: "#ffffff", category: "Tools" },
  { name: "Vite", level: 80, icon: SiVite, color: "#646CFF", category: "Tools" },
  { name: "Next.js", level: 60, icon: SiNextdotjs, color: "#ffffff", category: "Frontend" },
  { name: "Redux", level: 70, icon: SiRedux, color: "#764ABC", category: "State" },
  { name: "Node.js", level: 50, icon: SiNodedotjs, color: "#339933", category: "Backend" },
  { name: "Firebase", level: 65, icon: SiFirebase, color: "#FFCA28", category: "Backend" },
  { name: "Figma", level: 72, icon: SiFigma, color: "#F24E1E", category: "Design" },
  { name: "Vercel", level: 78, icon: SiVercel, color: "#ffffff", category: "Deployment" },
];

const categories = ["All", "Frontend", "Styling", "Tools", "State", "Backend", "Design", "Deployment"];

function SkillBar({ skill, visible }) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 hover-glow transition-all duration-300 group">
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: `${skill.color}18` }}
        >
          <skill.icon style={{ color: skill.color }} className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center">
            <span className="font-medium text-sm truncate">{skill.name}</span>
            <span className="text-xs text-muted-foreground ml-2 flex-shrink-0">{skill.level}%</span>
          </div>
        </div>
      </div>
      <div className="w-full bg-secondary rounded-full h-1.5">
        <div
          className="skill-bar-fill h-1.5 rounded-full"
          style={{ width: visible ? `${skill.level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [visible, setVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const filtered = activeCategory === "All"
    ? skills
    : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="text-center mb-12">
            <p className="text-primary font-medium text-sm uppercase tracking-widest mb-3">What I Know</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              My <span className="gradient-text">Skills</span>
            </h2>
            <div className="w-16 h-1 gradient-bg rounded-full mx-auto mb-6" />
            <p className="text-muted-foreground max-w-md mx-auto text-sm">
              Technologies I've worked with during my internship and personal projects
            </p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-testid={`skill-filter-${cat.toLowerCase()}`}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? "gradient-bg text-white shadow-md"
                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 border border-border"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((skill) => (
              <SkillBar key={skill.name} skill={skill} visible={visible} />
            ))}
          </div>

          <div className="mt-12 bg-card border border-border rounded-2xl p-6">
            <h3 className="font-semibold mb-4 text-center">Other Knowledge</h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {[
                "REST APIs", "Responsive Design", "Webpack", "ESLint", "Prettier",
                "VS Code", "Postman", "Local Storage", "React Hooks", "CSS Grid",
                "Flexbox", "SASS/SCSS", "npm/yarn/pnpm", "Accessibility", "SEO Basics"
              ].map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-secondary text-muted-foreground border border-border px-3 py-1.5 rounded-full hover:border-primary/50 hover:text-primary transition-colors cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
