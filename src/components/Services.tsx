import { services } from "@/data/portfolio";

const Services = () => {
  return (
    <section id="services" className="py-12 sm:py-20">
      <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center glowing-text">
        Services
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="glass-card p-6 sm:p-8 hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] transition-all duration-300 hover:-translate-y-1 group"
          >
            {/* Icon */}
            <div
              className={`w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center rounded-lg ${service.iconBg} text-3xl sm:text-4xl mb-6 group-hover:scale-110 transition-transform duration-300`}
            >
              {service.icon}
            </div>

            {/* Title */}
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
