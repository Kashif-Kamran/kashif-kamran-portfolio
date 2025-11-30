import { skillsData } from "@/data/portfolio";

// Official tech icon URLs from Simpleicons and official sources
const getTechIconUrl = (name: string): string => {
  const iconMap: { [key: string]: string } = {
    JavaScript:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
    TypeScript:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    "Node.js":
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
    React:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    "React Native":
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    NestJS:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg",
    Python:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
    AWS: "https://cdn.worldvectorlogo.com/logos/aws-2.svg",
    Git: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
    "OpenAI Integration": "https://cdn.worldvectorlogo.com/logos/openai-2.svg",
    "Stripe Integration": "https://cdn.worldvectorlogo.com/logos/stripe-2.svg",
    "n8n Automation": "https://n8n.io/favicon.ico",
    Puppeteer:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/puppeteer/puppeteer-original.svg",
    Docker:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  };

  return iconMap[name] || "";
};

const SkillsGrid = () => {
  return (
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 lg:grid-cols-7 gap-3 sm:gap-4 auto-cols-max justify-start">
        {skillsData.map((skill) => (
          <div
            key={skill.name}
            className="flex flex-col items-center justify-center p-3 gap-4 sm:p-4 bg-secondary/40 hover:bg-secondary/60 border border-secondary/50 hover:border-primary/50 transition-all duration-300 group cursor-pointer aspect-square"
          >
            {/* Official Icon Image */}
            <div className="mb-2 group-hover:scale-110 transition-transform duration-300 h-10 sm:h-12 w-10 sm:w-12 flex items-center justify-center">
              <img
                src={getTechIconUrl(skill.name)}
                alt={skill.name}
                className="h-full w-full object-contain filter saturate-110 group-hover:saturate-150 transition-all duration-300"
                loading="lazy"
              />
            </div>

            {/* Skill Name */}
            <span className="text-lg font-semibold text-center text-foreground group-hover:text-primary transition-colors duration-300 leading-tight">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsGrid;
