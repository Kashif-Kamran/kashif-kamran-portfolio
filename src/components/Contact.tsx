import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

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

      <div className="max-w-xl mx-auto glass-card p-6 sm:p-10">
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
    </section>
  );
};

export default Contact;
