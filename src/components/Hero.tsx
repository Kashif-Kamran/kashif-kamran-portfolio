import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, Github, Linkedin, Twitter } from "lucide-react";
import {
  personalInfo,
  heroTechHighlights,
  contactInfo,
  socialLinks,
} from "@/data/portfolio";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="py-8 sm:py-12 md:py-16">
      <div className="glass-card p-8 sm:p-12 md:p-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
            {/* LEFT COLUMN - Content (2 columns wide) */}
            <div className="space-y-4 flex flex-col justify-start md:col-span-2">
              {/* Greeting */}
              <p className="text-lg sm:text-xl font-medium text-primary">
                Hello, I'm
              </p>

              {/* Name */}
              <h1
                className="text-3xl sm:text-5xl md:text-6xl font-extrabold glowing-text glitch-text tracking-tight"
                data-text={personalInfo.fullName}
              >
                {personalInfo.fullName}
              </h1>

              {/* Job Title */}
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-primary">
                {personalInfo.headline}
              </h2>

              {/* Tech Stack */}
              <div className="space-y-3 pt-4 pb-6 border-t border-primary/20">
                <h3 className="text-xs font-semibold text-primary uppercase tracking-widest">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {heroTechHighlights.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="text-xs bg-primary/10 hover:bg-primary/20 border-primary/20"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => scrollToSection("projects")}
                  size="lg"
                  className="shadow-[0_0_20px_hsl(var(--primary)/0.5)] hover:shadow-[0_0_30px_hsl(var(--primary)/0.8)] transition-all"
                >
                  View Projects
                </Button>
                <Button
                  onClick={() => scrollToSection("contact")}
                  variant="outline"
                  size="lg"
                  className="border-primary/50 hover:bg-primary/10"
                >
                  Get in Touch
                </Button>
              </div>
            </div>

            {/* RIGHT COLUMN - Profile & Contact & Tech Stack */}
            <div className="space-y-8">
              {/* Profile Picture - Centered and Tilted */}
              <div className="flex justify-center">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.fullName}
                  className="rounded-2xl w-48 h-48 sm:w-56 sm:h-56 object-cover hero-glow-frame transition-transform duration-500 hover:scale-105 shadow-lg transform -rotate-3 hover:rotate-0"
                />
              </div>

              {/* Social Links */}
              <div className="space-y-4">
                <div className="flex flex-col gap-3">
                  <a
                    href={socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg glass-card hover:bg-primary/10 transition-colors group"
                  >
                    <Twitter className="w-5 h-5 text-primary group-hover:scale-110 transition-transform flex-shrink-0" />
                    <span className="text-sm sm:text-base font-medium">
                      Follow on Twitter
                    </span>
                  </a>
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg glass-card hover:bg-primary/10 transition-colors group"
                  >
                    <Github className="w-5 h-5 text-primary group-hover:scale-110 transition-transform flex-shrink-0" />
                    <span className="text-sm sm:text-base font-medium">
                      Follow on GitHub
                    </span>
                  </a>
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg glass-card hover:bg-primary/10 transition-colors group"
                  >
                    <Linkedin className="w-5 h-5 text-primary group-hover:scale-110 transition-transform flex-shrink-0" />
                    <span className="text-sm sm:text-base font-medium">
                      Follow on LinkedIn
                    </span>
                  </a>
                </div>
              </div>

              {/* Contact Information - Email only */}
              <div className="space-y-3 pt-4 border-t border-primary/20">
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-3 p-3 rounded-lg glass-card hover:bg-primary/10 transition-colors group"
                >
                  <Mail className="w-5 h-5 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-xs sm:text-sm font-medium break-all">
                    {contactInfo.email}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
