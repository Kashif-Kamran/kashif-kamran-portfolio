const Articles = () => {
  const articles = [
    {
      category: "Web Development",
      title: "The Future of State Management in React",
      description:
        "A deep dive into Signals, Zustand, and how modern React patterns are shifting away from traditional Redux boilerplate.",
      date: "2024-10-01",
      icon: "⚛️",
      borderColor: "border-primary",
      bgColor: "bg-primary/20",
      iconBg: "bg-primary/20",
      iconBorder: "border-primary/50",
      categoryColor: "text-primary",
    },
    {
      category: "Architecture",
      title: "Building Resilient Microservices with Kafka",
      description:
        "Exploring best practices for event-driven architecture, ensuring fault tolerance and scalability across distributed systems.",
      date: "2024-08-25",
      icon: "⚙️",
      borderColor: "border-blue-500",
      bgColor: "bg-blue-500/20",
      iconBg: "bg-blue-500/20",
      iconBorder: "border-blue-500/50",
      categoryColor: "text-blue-400",
    },
  ];

  return (
    <section id="articles" className="py-12 sm:py-20">
      <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center glowing-text">
        Tech Articles
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {articles.map((article) => (
          <div
            key={article.title}
            className="transition-all duration-300 hover:-translate-y-1"
          >
            <a
              href="#"
              className={`block glass-card p-6 border-l-4 ${article.borderColor} hover:shadow-[0_0_20px_hsl(var(--primary)/0.4)]`}
            >
              <div className="flex items-start space-x-3 sm:space-x-4">
                <div
                  className={`flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center rounded-full ${article.iconBg} text-2xl sm:text-3xl border ${article.iconBorder} mt-1`}
                >
                  {article.icon}
                </div>
                <div className="min-w-0 flex-grow">
                  <p
                    className={`text-xs sm:text-sm font-medium mb-1 uppercase tracking-wider ${article.categoryColor}`}
                  >
                    {article.category}
                  </p>
                  <h3 className="text-lg sm:text-2xl font-extrabold mb-1 sm:mb-2 text-foreground line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
                    {article.description}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground/70">
                    {article.date}
                  </p>
                </div>
              </div>
            </a>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <a
          href="#articles"
          className="text-primary font-semibold text-sm sm:text-base hover:text-primary/80 transition"
        >
          View All Articles &rarr;
        </a>
      </div>
    </section>
  );
};

export default Articles;
