import { Github, Linkedin } from "lucide-react";
import { socialLinks, footerInfo } from "@/data/portfolio";

const Footer = () => {
  return (
    <footer className="py-6 sm:py-10 mt-10 border-t border-primary/30 text-center text-xs sm:text-sm text-muted-foreground">
      <p className="mb-3">
        &copy; {footerInfo.copyrightYear} Kashif Kamran. Built with{" "}
        {footerInfo.builtWith}.
      </p>
      <div className="flex justify-center space-x-6 mt-3">
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors flex items-center gap-2"
          aria-label="GitHub"
        >
          <Github className="w-4 h-4" />
          <span className="hidden sm:inline">GitHub</span>
        </a>
        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors flex items-center gap-2"
          aria-label="LinkedIn"
        >
          <Linkedin className="w-4 h-4" />
          <span className="hidden sm:inline">LinkedIn</span>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
