import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, Github, Linkedin, Twitter, Instagram } from "lucide-react";
import { socialLinks, contactInfo } from "@/data/portfolio";

const Contact = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
  };

  return (
    <section id="contact" className="py-12 sm:py-20">
      <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center glowing-text">
        Get in Touch
      </h2>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* LEFT COLUMN - Contact Form */}
          <div className="glass-card p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div>
                <Label htmlFor="name" className="text-foreground">
                  Full Name
                </Label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="glass-card bg-white/5 border-primary/50 focus:border-primary mt-2"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-foreground">
                  Email Address
                </Label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="glass-card bg-white/5 border-primary/50 focus:border-primary mt-2"
                />
              </div>
              <div>
                <Label htmlFor="message" className="text-foreground">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="glass-card bg-white/5 border-primary/50 focus:border-primary mt-2"
                />
              </div>
              <div>
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_10px_hsl(var(--primary)/0.7)] hover:shadow-[0_0_25px_hsl(var(--primary))]"
                  size="lg"
                >
                  Send Message
                </Button>
              </div>
            </form>
          </div>

          {/* RIGHT COLUMN - Contact & Social Links */}
          <div className="space-y-4 sm:space-y-6">
            {/* Email */}
            <a
              href={`mailto:${contactInfo.email}`}
              className="flex items-center gap-3 p-3 rounded-lg glass-card hover:bg-primary/10 transition-colors group"
            >
              <Mail className="w-5 h-5 text-primary group-hover:scale-110 transition-transform flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm sm:text-base font-medium break-all">
                  {contactInfo.email}
                </p>
              </div>
            </a>

            {/* Phone */}
            <a
              href={`tel:${contactInfo.phone}`}
              className="flex items-center gap-3 p-3 rounded-lg glass-card hover:bg-primary/10 transition-colors group"
            >
              <svg
                className="w-5 h-5 text-primary flex-shrink-0 group-hover:scale-110 transition-transform"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <div>
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="text-sm sm:text-base font-medium">
                  {contactInfo.phone}
                </p>
              </div>
            </a>

            {/* Social Links */}
            <div className="space-y-4 pt-4 border-t border-primary/20">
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

              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg glass-card hover:bg-primary/10 transition-colors group"
              >
                <Instagram className="w-5 h-5 text-primary group-hover:scale-110 transition-transform flex-shrink-0" />
                <span className="text-sm sm:text-base font-medium">
                  Follow on Instagram
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
