import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { articles } from "@/data/portfolio";

const Articles = () => {
  return (
    <section id="articles" className="py-12 sm:py-20">
      <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center glowing-text">
        Tech Articles
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {articles.map((article) => (
          <a
            key={article.title}
            href={article.link}
            className="group block glass-card hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] transition-all duration-300 hover:-translate-y-1 overflow-hidden"
          >
            <div className="p-6 sm:p-8 h-full flex flex-col">
              {/* Header with Icon and Category */}
              <div className="flex items-start justify-between mb-4 gap-4">
                <div
                  className={`flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-lg ${article.iconBg} text-2xl sm:text-3xl border ${article.iconBorder} group-hover:scale-110 transition-transform duration-300`}
                >
                  {article.icon}
                </div>
                <Badge
                  className={`text-xs font-semibold whitespace-nowrap ${article.categoryColor} ${article.bgColor} border ${article.borderColor}`}
                >
                  {article.category}
                </Badge>
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                {article.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-4 flex-grow line-clamp-2">
                {article.description}
              </p>

              {/* Footer with Date and CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <p className="text-xs text-muted-foreground/70">
                  {new Date(article.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
                <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="text-center mt-12">
        <a
          href="#articles"
          className="inline-flex items-center gap-2 text-primary font-semibold text-sm sm:text-base hover:text-primary/80 transition group"
        >
          View All Articles
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </section>
  );
};

export default Articles;
