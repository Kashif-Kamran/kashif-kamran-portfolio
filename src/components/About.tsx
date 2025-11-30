import { aboutSection, programmingQuotes } from "@/data/portfolio";
import { Quote } from "lucide-react";

const About = () => {
  // Get a random quote
  const randomQuote =
    programmingQuotes[Math.floor(Math.random() * programmingQuotes.length)];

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
    <section id="about" className="py-12 sm:py-20">
      <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center glowing-text">
        {aboutSection.title}
      </h2>

      {/* Main Bio Section with Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
        {/* Highlights Card */}
        <div className="lg:col-span-2 glass-card p-6 sm:p-8 space-y-4">
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold text-primary mb-6">
              {aboutSection.subtitle}
            </h3>
          </div>

          {/* Key Highlights as Bullet Points */}
          <div className="space-y-4">
            {aboutSection.highlights.map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="text-primary mt-1 flex-shrink-0 font-bold">
                  •
                </span>
                <div className="text-sm sm:text-base text-muted-foreground">
                  {renderHighlightedText(highlight.text, highlight.highlights)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Programming Quote Section - Enhanced Wisdom Card */}
        <div className="lg:col-span-1 glass-card p-6 sm:p-8 flex flex-col justify-center hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] transition-all duration-300 hover:-translate-y-1 group">
          {/* Quote Icon Background */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <Quote className="w-20 h-20 sm:w-24 sm:h-24 text-primary" />
          </div>

          {/* Header */}
          <div className="flex items-start gap-3 mb-6 relative z-10">
            <div className="p-2 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors">
              <Quote className="w-5 h-5 text-primary flex-shrink-0" />
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-primary">
              Today's Wisdom
            </h4>
          </div>

          {/* Quote Text */}
          <p className="text-sm sm:text-base text-muted-foreground italic leading-relaxed relative z-10 font-medium">
            "{randomQuote}"
          </p>

          {/* Decorative Element */}
          <div className="mt-6 pt-4 border-t border-primary/20 flex justify-center opacity-50 group-hover:opacity-75 transition-opacity">
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-primary/40"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Education Section - Commented Out */}
      {/* 
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold mb-6 glowing-text">
            Education Journey
          </h3>
          <div className="glass-card p-6 sm:p-8 space-y-6">
            <div className="space-y-4 pb-6 border-b border-primary/20">
              <div className="space-y-2">
                <h4 className="text-xl sm:text-2xl font-bold text-primary">
                  {education.degree}
                </h4>
                <p className="text-lg font-semibold text-accent">
                  {education.institution}
                </p>
                <p className="text-sm text-muted-foreground">
                  {education.description}
                </p>
              </div>
              <div className="bg-primary/20 px-4 py-2 rounded-lg inline-block">
                <p className="text-sm font-semibold text-primary">
                  {education.period}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h5 className="text-lg font-semibold text-primary">Highlights</h5>
              <ul className="space-y-3">
                {education.highlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base text-foreground"
                  >
                    <span className="text-accent mt-1 flex-shrink-0">✓</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      */}
    </section>
  );
};

export default About;
