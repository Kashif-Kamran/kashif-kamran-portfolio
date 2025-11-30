import { Badge } from "@/components/ui/badge";
import { experiences, education, personalInfo } from "@/data/portfolio";
import GitHubGraph from "./GitHubGraph";

const Experience = () => {
  // Function to render text with inline highlights
  const renderHighlightedText = (text: string, highlights: string[]) => {
    let parts: (string | JSX.Element)[] = [text];

    highlights.forEach((highlight) => {
      parts = parts.flatMap((part, partIdx) => {
        if (typeof part !== "string") return [part];

        const regex = new RegExp(`\\{${highlight}\\}`, "g");
        const result: (string | JSX.Element)[] = [];
        let lastIdx = 0;
        let match;

        while ((match = regex.exec(part)) !== null) {
          // Add text before the match
          if (match.index > lastIdx) {
            result.push(part.substring(lastIdx, match.index));
          }
          // Add the highlighted text
          result.push(
            <span
              key={`${highlight}-${partIdx}-${match.index}`}
              className="font-semibold underline decoration-primary decoration-2 underline-offset-2 text-foreground"
            >
              {highlight}
            </span>
          );
          lastIdx = regex.lastIndex;
        }

        // Add remaining text after last match
        if (lastIdx < part.length) {
          result.push(part.substring(lastIdx));
        }

        return result.length > 0 ? result : [part];
      }) as (string | JSX.Element)[];
    });

    return parts;
  };
  return (
    <section id="experience" className="py-12 sm:py-20">
      <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center glowing-text">
        Experience Journey
      </h2>

      <div className="space-y-8 sm:space-y-10">
        {/* Experience Timeline */}
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="relative pl-8 border-l-2 border-primary/30"
          >
            {/* Timeline Dot */}
            <div className="absolute left-[-9px] top-2 w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />

            {/* Experience Card */}
            <div className="glass-card p-6 sm:p-8 hover:bg-card/80 transition-all duration-300">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold">{exp.title}</h3>
                  <p className="text-lg text-primary font-semibold">
                    {exp.company}
                  </p>
                </div>
                <span className="text-sm font-semibold text-muted-foreground bg-primary/10 px-3 py-1 rounded-full">
                  {exp.period}
                </span>
              </div>

              {/* Description - Minimal */}
              <p className="text-sm sm:text-base text-muted-foreground mb-6 line-clamp-1">
                {renderHighlightedText(
                  exp.description,
                  exp.highlights?.map((h) => h.highlights || []).flat() || []
                )}
              </p>

              {/* Highlights with inline text - like About section */}
              <div className="space-y-3 mb-6">
                {exp.highlights?.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="text-primary mt-1 flex-shrink-0 font-bold">
                      •
                    </span>
                    <div className="text-sm sm:text-base text-muted-foreground">
                      {renderHighlightedText(
                        highlight.text,
                        highlight.highlights
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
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

        {/* GitHub Contributions */}
        <GitHubGraph username={personalInfo.githubUsername} />

        {/* Education */}
        <div className="glass-card p-6 sm:p-8">
          <h3 className="text-xl sm:text-2xl font-bold mb-4">Education</h3>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
              <p className="text-lg font-semibold">{education.degree}</p>
              <p className="text-muted-foreground">{education.institution}</p>
            </div>
            <span className="text-sm font-semibold text-muted-foreground bg-primary/10 px-3 py-1 rounded-full mt-2 sm:mt-0">
              {education.period}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
