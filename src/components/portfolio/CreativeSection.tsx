import { Music, Brain, Mic, Heart, GraduationCap } from "lucide-react";

const traits = [
  { icon: Music, label: "High-Level Discipline & Consistency" },
  { icon: Brain, label: "Advanced Pattern Recognition" },
  { icon: Mic, label: "Performance Confidence" },
  { icon: GraduationCap, label: "Teaching & Mentorship" },
  { icon: Heart, label: "Emotional Intelligence" },
];

const CreativeSection = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 space-y-4">
            {traits.map((t) => (
              <div
                key={t.label}
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border card-hover"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <t.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">{t.label}</span>
              </div>
            ))}
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Creative & <span className="text-gradient">Leadership</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              As a trained pianist and vocal trainer, I bring high-level discipline, advanced pattern
              recognition, and performance confidence into every project. These creative skills
              strengthen technical leadership and collaborative execution, bridging the gap between
              structured engineering and innovative problem-solving.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreativeSection;
