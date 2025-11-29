import { Phone, Mail, Github, Linkedin, Instagram } from "lucide-react";
import SkillsTicker from "./SkillsTicker";

const About = () => {
  return (
    <section id="about" className="py-12 sm:py-20">
      <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center glowing-text">
        About Me
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
        {/* Bio Card */}
        <div className="lg:col-span-2 glass-card p-6 sm:p-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-primary mb-3 sm:mb-4">
            My Journey
          </h3>
          <p className="text-sm sm:text-lg leading-relaxed mb-4 sm:mb-6 text-muted-foreground">
            I'm a full-stack engineer with 2+ years of experience building 
            production-ready applications in Javascript technologies. I've worked 
            both as part of teams and as the sole founding engineer on projects, 
            where I was responsible for designing architecture, building core 
            features, and shipping full MVPs. I enjoy tackling complex problems 
            independently, breaking them into manageable parts, and delivering 
            clean, scalable solutions.
          </p>
          <p className="text-sm sm:text-lg leading-relaxed mb-4 sm:mb-6 text-muted-foreground">
            Over the past few months, I've concentrated on high-impact backend 
            engineering with a strong focus on database performance, system security, 
            and production readiness. I've optimized MongoDB queries from 10 seconds 
            to sub-second response times, implemented secure payment workflows, and 
            strengthened application security for high-traffic operations.
          </p>
          <p className="text-muted-foreground text-xs sm:text-sm italic">
            "The art of development lies not just in writing code, but in
            engineering a solution that scales."
          </p>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-1 glass-card p-6 sm:p-8 space-y-4 sm:space-y-6">
          <h4 className="text-xl sm:text-2xl font-semibold text-primary mb-2 sm:mb-4">
            Direct Contact
          </h4>

          <div className="space-y-3 sm:space-y-4 text-sm sm:text-base">
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              <p className="text-foreground">+92-325-2265408</p>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              <p className="text-foreground">kashifkamran.aalvi@gmail.com</p>
            </div>
          </div>

          <h4 className="text-lg sm:text-xl font-semibold text-primary mt-4 sm:mt-6">
            Social Presence
          </h4>
          <div className="flex space-x-4 sm:space-x-6 justify-center">
            <a
              href="https://github.com/Kashif-Kamran"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 glass-card hover:bg-white/20 transition duration-300"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 sm:w-6 sm:h-6 text-foreground hover:text-primary transition-colors" />
            </a>
            <a
              href="https://linkedin.com/in/iamkashifkamran"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 glass-card hover:bg-white/20 transition duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 text-foreground hover:text-primary transition-colors" />
            </a>
          </div>
        </div>
      </div>

      <SkillsTicker />
    </section>
  );
};

export default About;
