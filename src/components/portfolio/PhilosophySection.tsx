import { Layers, Shield, Database, Zap, Users, Server } from "lucide-react";

const pillars = [
  { icon: Layers, title: "Clean Architecture", desc: "Maintainable, modular code that scales with the project." },
  { icon: Shield, title: "Secure Backend", desc: "Security-first design in every API endpoint and data flow." },
  { icon: Database, title: "Efficient Data", desc: "Optimized schemas and queries for peak performance." },
  { icon: Zap, title: "Performance", desc: "Minimal load times, efficient resource utilization." },
  { icon: Users, title: "User-Centered UI", desc: "Interfaces designed for clarity, speed, and delight." },
  { icon: Server, title: "Scalable Deploy", desc: "Infrastructure built to grow from MVP to enterprise." },
];

const PhilosophySection = () => {
  return (
    <section id="philosophy" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Project <span className="text-gradient">Philosophy</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Every system is engineered not only to function — but to scale, adapt, and endure.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {pillars.map((p) => (
            <div key={p.title} className="p-6 rounded-xl bg-card border border-border card-hover text-center">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <p.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
