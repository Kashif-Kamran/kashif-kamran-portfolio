import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/portfolio";

const Projects = () => {
  return (
    <section id="projects" className="py-12 sm:py-20">
      <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center glowing-text">
        Featured Projects
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="glass-card p-6 sm:p-8 hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] transition-all duration-300 group"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`text-4xl sm:text-5xl bg-gradient-to-br ${project.gradient} p-3 rounded-xl`}
                >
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

            {/* Introduction - Minimal */}
            <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed line-clamp-2">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2">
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
