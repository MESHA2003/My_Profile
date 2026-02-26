import { ArrowDown, Mail, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center hero-bg overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-primary/30 bg-primary/5">
          <span className="text-xs font-mono font-medium text-primary tracking-wider uppercase">
            Available for Projects
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
          <span className="text-foreground">Meshack Ezra</span>
          <br />
          <span className="text-gradient">Mandia</span>
        </h1>

        <div className="max-w-2xl mx-auto mb-4">
          <p className="text-lg sm:text-xl text-muted-foreground font-medium">
            Full-Stack Software Engineer · Django Ecosystem Specialist · Application Systems Architect
          </p>
        </div>

        <p className="max-w-xl mx-auto text-sm text-muted-foreground/70 mb-10 typing-effect font-mono">
          Engineering scalable, secure, and performance-driven digital systems.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="gap-2 bg-primary hover:bg-primary/90">
            <a href="#tech-stack">
              <FolderOpen size={18} />
              View Projects
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="gap-2 border-border hover:bg-muted">
            <a href="#contact">
              <Mail size={18} />
              Contact Me
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 float-animation text-muted-foreground hover:text-primary transition-colors"
      >
        <ArrowDown size={24} />
      </a>
    </section>
  );
};

export default HeroSection;
