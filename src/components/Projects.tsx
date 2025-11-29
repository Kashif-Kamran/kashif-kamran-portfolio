import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Spiel Rad",
      description:
        "A multi-tenant web application that helps clinicians create structured radiology reports. Combines customizable templates with AI-driven transcription (speech-to-text, text-to-speech) and ChatGPT-powered assistance, enabling faster, more accurate report generation.",
      icon: "🏥",
      tech: ["TypeScript", "NestJS", "React", "MongoDB", "AWS EC2", "OpenAI", "Stripe"],
      link: "#",
      highlights: [
        "Led backend development as sole founding engineer, designing MVP from ground up",
        "Integrated OpenAI Whisper API for speech-to-text automated report generation",
        "Implemented Stripe payments with subscription and one-time flows",
        "Designed scalable database schema and clean architecture for rapid development"
      ],
      gradient: "from-primary/20 to-accent/20"
    },
    {
      title: "Farm Pulse",
      description:
        "A comprehensive farm management system for livestock operations. Tracks animal health, diet, vaccinations, feed inventory, and expenses, while supporting multi-role access for veterinarians, caretakers, nutritionists, and admins.",
      icon: "🌾",
      tech: ["NestJS", "React", "MongoDB", "Oracle Cloud", "Turborepo", "TailwindCSS"],
      github: "https://github.com/Kashif-Kamran",
      highlights: [
        "Built end-to-end as sole full-stack developer from database to deployment",
        "Implemented role-based access control with secure authentication flows",
        "Developed health tracking, diet planning, and inventory management modules",
        "Optimized queries with caching, reducing server load during high-volume operations"
      ],
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      title: "AI Chatbot Platform",
      description:
        "An enterprise-grade AI-based chatbot platform with modular React frontend and scalable NestJS backend. Features socket-based indexing workflow for long-running LLM tasks with live notifications.",
      icon: "🤖",
      tech: ["React", "NestJS", "MongoDB", "Docker", "Socket.io", "Turborepo", "ShadCN"],
      highlights: [
        "Built full-stack features enabling faster development and cleaner deployments",
        "Set up backend from scratch with clean database schemas and REST API layer",
        "Implemented socket-based workflow for improved client-server stability",
        "Optimized database structures with indexing strategies for better performance"
      ],
      gradient: "from-cyan-500/20 to-blue-500/20"
    }
  ];

  return (
    <section id="projects" className="py-12 sm:py-20">
      <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center glowing-text">
        Featured Projects
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="glass-card p-6 sm:p-8 hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] transition-all duration-300 group"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`text-4xl sm:text-5xl bg-gradient-to-br ${project.gradient} p-3 rounded-xl`}>
                  {project.icon}
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>
              
              <div className="flex gap-2">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 glass-card hover:bg-primary/20 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 glass-card hover:bg-primary/20 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">
              {project.description}
            </p>

            {/* Highlights */}
            <ul className="space-y-2 mb-4 text-xs sm:text-sm text-muted-foreground">
              {project.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-primary mt-1">▸</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
              {project.tech.map((tech, idx) => (
                <Badge
                  key={idx}
                  variant="secondary"
                  className="text-xs bg-primary/10 hover:bg-primary/20 border-primary/20"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
