import { Badge } from "@/components/ui/badge";

const Experience = () => {
  const experiences = [
    {
      title: "Software Engineer III",
      company: "Softoo",
      period: "July 2024 - Present",
      description:
        "Built an AI-based chatbot platform with a modular React frontend and scalable NestJS backend, focused on improving architecture, performance, and user experience.",
      achievements: [
        "Built full-stack features across React (Turborepo, ShadCN, TailwindCSS) and NestJS (MongoDB, Docker), enabling faster development and cleaner deployments.",
        "Set up the backend project from scratch using NestJS, designing clean database schemas and building a REST-based API layer. Bootstrapped frontend theme, API layer, and caching (Redux + React Query).",
        "Built a socket-based indexing workflow that handled long-running LLM tasks while supporting live notifications, improving client-server stability and user experience.",
        "Designed and optimized database structures, implemented indexing strategies, and integrated database operations into the dashboard."
      ],
      tech: ["React", "NestJS", "MongoDB", "Docker", "Socket.io", "Turborepo", "ShadCN", "Redux", "React Query"]
    },
    {
      title: "Software Engineer II",
      company: "NOVA",
      period: "July 2023 - June 2024",
      description:
        "Worked on two major projects: a healthcare-related hearing test application and a data-centric platform, with a focus on optimizing both user experience and system performance.",
      achievements: [
        "Contributed to crucial modules such as authentication, PDF report generation, dynamic form creation, and socket-based real-time communication.",
        "Regularly participated in sprint planning, retros, and team demos to drive transparency and collaboration.",
        "Worked cross-functionally with product managers and frontend teams to align backend delivery with user requirements.",
        "Fine-tuned open-source LLMs (Mistral, Falcon) as part of R&D effort to automate web scraping, reducing ongoing maintenance costs."
      ],
      tech: ["Node.js", "React", "Socket.io", "PDF Generation", "MySQL", "PostgreSQL", "LLM Fine-tuning"]
    }
  ];

  const recentFocus = {
    title: "Recent Focus & Advanced Backend Work",
    items: [
      "Introduced advanced MongoDB indexing (including compound and partial indexes) after in-depth research and benchmarking, significantly improving query performance.",
      "Re-architected backend services and database schemas to handle complex workloads, optimizing aggregation pipelines and queries to cut API latency from 10 seconds to sub-second response times.",
      "Implemented payment gateway workflows end-to-end, collaborating directly with CTO to design secure transaction flows and integrate reliable subscription and billing mechanisms.",
      "Strengthened application security posture by identifying performance bottlenecks, mitigating potential DDoS vectors, and hardening critical endpoints for safer high-traffic operations."
    ]
  };

  return (
    <section id="experience" className="py-12 sm:py-20">
      <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center glowing-text">
        Experience Journey
      </h2>

      <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10">
        {/* Experience Timeline */}
        {experiences.map((exp, index) => (
          <div key={index} className="relative pl-8 border-l-2 border-primary/30">
            {/* Timeline Dot */}
            <div className="absolute left-[-9px] top-2 w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />

            {/* Experience Card */}
            <div className="glass-card p-6 sm:p-8 hover:bg-card/80 transition-all duration-300">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold">
                    {exp.title}
                  </h3>
                  <p className="text-lg text-primary font-semibold">
                    {exp.company}
                  </p>
                </div>
                <span className="text-sm font-semibold text-muted-foreground bg-primary/10 px-3 py-1 rounded-full">
                  {exp.period}
                </span>
              </div>

              <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">
                {exp.description}
              </p>

              <ul className="space-y-3 mb-6">
                {exp.achievements.map((achievement, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base text-foreground"
                  >
                    <span className="text-primary mt-1 flex-shrink-0">▸</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
                {exp.tech.map((tech, idx) => (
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
          </div>
        ))}

        {/* Recent Focus Section */}
        <div className="glass-card p-6 sm:p-8 bg-accent/5 border-accent/20">
          <h3 className="text-xl sm:text-2xl font-bold mb-4 text-accent">
            {recentFocus.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Over the past few months, concentrated on high-impact backend engineering with strong focus on:
          </p>
          <ul className="space-y-3">
            {recentFocus.items.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-base text-foreground"
              >
                <span className="text-accent mt-1 flex-shrink-0">★</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Education */}
        <div className="glass-card p-6 sm:p-8">
          <h3 className="text-xl sm:text-2xl font-bold mb-4">Education</h3>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
              <p className="text-lg font-semibold">Bachelor of Computer Science</p>
              <p className="text-muted-foreground">NUCES - FAST</p>
            </div>
            <span className="text-sm font-semibold text-muted-foreground bg-primary/10 px-3 py-1 rounded-full mt-2 sm:mt-0">
              2019 - 2023
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
