import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="py-16 sm:py-24 md:py-32">
      <div className="glass-card p-8 sm:p-12 md:p-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Profile Picture */}
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
              alt="Muhammad Profile"
              className="rounded-full w-32 h-32 sm:w-40 sm:h-40 object-cover hero-glow-frame transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Introduction */}
          <div className="space-y-4">
            <p className="text-lg sm:text-xl font-medium text-primary">
              Hello, I am
            </p>

            <h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold glowing-text glitch-text tracking-tight"
              data-text="KASHIF KAMRAN"
            >
              KASHIF KAMRAN
            </h1>
            
            <h2 className="text-xl sm:text-2xl md:text-3xl font-light text-muted-foreground max-w-3xl mx-auto">
              Full-Stack Software Engineer specializing in{' '}
              <span className="text-accent font-semibold">
                JavaScript — MERN — NestJS
              </span>
            </h2>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Full-stack engineer with 2+ years of experience building production-ready applications. 
            I enjoy tackling complex problems independently, breaking them into manageable parts, 
            and delivering clean, scalable solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              onClick={() => scrollToSection('projects')}
              size="lg"
              className="shadow-[0_0_20px_hsl(var(--primary)/0.5)] hover:shadow-[0_0_30px_hsl(var(--primary)/0.8)] transition-all"
            >
              View Projects
            </Button>
            <Button
              onClick={() => scrollToSection('contact')}
              variant="outline"
              size="lg"
              className="border-primary/50 hover:bg-primary/10"
            >
              Get in Touch
            </Button>
          </div>

          {/* Tech Stack Highlights */}
          <div className="pt-8">
            <div className="inline-flex flex-wrap gap-3 justify-center items-center text-sm text-muted-foreground">
              <span className="font-mono">NestJS</span>
              <span className="text-primary">•</span>
              <span className="font-mono">React</span>
              <span className="text-primary">•</span>
              <span className="font-mono">TypeScript</span>
              <span className="text-primary">•</span>
              <span className="font-mono">MongoDB</span>
              <span className="text-primary">•</span>
              <span className="font-mono">AWS</span>
              <span className="text-primary">•</span>
              <span className="font-mono">Docker</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
