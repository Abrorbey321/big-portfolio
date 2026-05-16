import { useEffect, useRef, useState } from "react";
import { Github, ExternalLink, Star } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    description: "A full-featured admin dashboard for managing products, orders, and customers. Includes real-time charts, data tables, and a clean analytics overview.",
    tags: ["React", "Tailwind CSS", "Chart.js", "REST API"],
    github: "https://github.com",
    demo: "https://vazifa-shop.netlify.app/",
    featured: true,
    category: "Dashboard",
    gradient: "from-purple-500 to-blue-500",
    icon: "🛍️",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A Kanban-style project management tool with drag-and-drop, priority tags, due dates, and team collaboration features.",
    tags: ["React", "Redux", "Framer Motion", "LocalStorage"],
    github: "https://github.com",
    demo: "https://vazifa-todolist.netlify.app/",
    featured: true,
    category: "Productivity",
    gradient: "from-blue-500 to-cyan-500",
    icon: "✅",
  },
  {
    id: 3,
    title: "Weather App",
    description: "A beautiful weather application using OpenWeather API with location detection, 7-day forecast, weather maps, and animated weather icons.",
    tags: ["React", "OpenWeather API", "Geolocation", "CSS Animations"],
    github: "https://github.com",
    demo: "https://weather-appqwe.netlify.app/",
    featured: false,
    category: "API Integration",
    gradient: "from-cyan-500 to-teal-500",
    icon: "🌤️",
  },
  {
    id: 4,
    title: "Portfolio Website",
    description: "This very portfolio! Built with React, Tailwind CSS, and Framer Motion. Features dark mode, smooth animations, and a responsive design.",
    tags: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    github: "https://github.com/haqimda",
    demo: "https://haqimda.netlify.app/",
    featured: false,
    category: "Personal",
    gradient: "from-violet-500 to-purple-500",
    icon: "💼",
  },
  {
    id: 5,
    title: "Movie Search App",
    description: "Discover and explore movies using TMDB API. Search by title, filter by genre, view ratings, trailers, and save favorites to watchlist.",
    tags: ["React", "TMDB API", "React Query", "Zustand"],
    github: "https://github.com",
    demo: "https://uzkinonet.netlify.app/",
    featured: false,
    category: "API Integration",
    gradient: "from-rose-500 to-pink-500",
    icon: "🎬",
  },
  {
    id: 6,
    title: "Real-Time Chat App",
    description: "A minimal yet powerful chat application with real-time messaging, user authentication, emoji support, and message history.",
    tags: ["React", "Firebase", "Realtime DB", "CSS Modules"],
    github: "https://github.com",
    demo: "https://aproduct.vercel.app/",
    featured: false,
    category: "Full Stack",
    gradient: "from-orange-500 to-yellow-500",
    icon: "💬",
  },
    {
    id: 7,
    title: "Quiz App",
    description: "A Kanban-style project management tool with drag-and-drop, priority tags, due dates, and team collaboration features.",
    tags: ["React", "Redux", "Framer Motion", "LocalStorage"],
    github: "https://github.com",
    demo: "https://quiz-plat.netlify.app/",
    featured: true,
    category: "Productivity",
    gradient: "from-blue-500 to-cyan-500",
    icon: "⁉️",
  },
    {
    id: 8,
    title: "Booking App",
    description: "A Kanban-style project management tool with drag-and-drop, priority tags, due dates, and team collaboration features.",
    tags: ["React", "Redux", "Framer Motion", "LocalStorage"],
    github: "https://github.com",
    demo: "https://vazifa-booking.netlify.app/",
    featured: true,
    category: "Productivity",
    gradient: "from-blue-500 to-cyan-500",
    icon: "📕",
  },
     {
    id: 9,
    title: "Restaurant App",
    description: "A Kanban-style project management tool with drag-and-drop, priority tags, due dates, and team collaboration features.",
    tags: ["React", "Redux", "Framer Motion", "LocalStorage"],
    github: "https://github.com",
    demo: "https://arestaurant.vercel.app/",
    featured: true,
    category: "Productivity",
    gradient: "from-blue-500 to-cyan-500",
    icon: "🍽️",

  },

];

const categories = ["All", "Dashboard", "Productivity", "API Integration", "Personal", "Full Stack"];

function ProjectCard({ project, index, visible }) {
  return (
    <div
      className={`group bg-card border border-border rounded-2xl overflow-hidden hover-glow transition-all duration-500 flex flex-col`}
      style={{ transitionDelay: `${index * 80}ms`, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)" }}
      data-testid={`project-card-${project.id}`}
    >
      <div className={`h-36 bg-gradient-to-br ${project.gradient} relative overflow-hidden flex items-center justify-center`}>
        <span className="text-5xl">{project.icon}</span>
        <div className="absolute inset-0 bg-black/20" />
        {project.featured && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
            <Star className="w-3 h-3 fill-white" />
            Featured
          </div>
        )}
        <div className="absolute bottom-3 left-3">
          <span className="text-white/80 text-xs bg-white/15 px-2 py-1 rounded-full">{project.category}</span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-bold text-base mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-md font-medium">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`project-github-${project.id}`}
            className="flex-1 flex items-center justify-center gap-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground text-sm py-2 px-3 rounded-lg border border-border transition-all"
          >
            <Github className="w-4 h-4" />
            Code
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`project-demo-${project.id}`}
            className="flex-1 flex items-center justify-center gap-2 gradient-bg text-white text-sm py-2 px-3 rounded-lg transition-all hover:opacity-90"
          >
            <ExternalLink className="w-4 h-4" />
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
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
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section-padding bg-secondary/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="text-center mb-12">
            <p className="text-primary font-medium text-sm uppercase tracking-widest mb-3">What I've Built</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              My <span className="gradient-text">Projects</span>
            </h2>
            <div className="w-16 h-1 gradient-bg rounded-full mx-auto mb-6" />
            <p className="text-muted-foreground max-w-md mx-auto text-sm">
              A collection of projects built during my internship and personal time
            </p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-testid={`project-filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? "gradient-bg text-white shadow-md"
                    : "bg-secondary text-muted-foreground hover:text-foreground border border-border"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} visible={visible} />
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="view-all-github"
              className="inline-flex items-center gap-2 bg-card border border-border text-foreground px-6 py-3 rounded-xl font-medium hover:border-primary/50 hover:text-primary transition-all duration-200"
            >
              <Github className="w-5 h-5" />
              View All on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
