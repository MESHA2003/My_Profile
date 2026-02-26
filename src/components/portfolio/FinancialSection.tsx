import { TrendingUp, BarChart3, Target, DollarSign, PieChart } from "lucide-react";

const skills = [
  { icon: TrendingUp, label: "Risk Management Discipline" },
  { icon: BarChart3, label: "Market Structure Analysis" },
  { icon: Target, label: "Strategic Planning" },
  { icon: DollarSign, label: "Capital Allocation Logic" },
  { icon: PieChart, label: "Data-Driven Decision Making" },
];

const FinancialSection = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Financial & <span className="text-gradient">Analytical</span> Expertise
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              My experience in financial markets enhances how I design scalable and resilient software
              systems. The analytical mindset transfers directly into architectural decisions, risk
              assessment, and performance optimization.
            </p>
          </div>
          <div className="space-y-4">
            {skills.map((s) => (
              <div
                key={s.label}
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border card-hover"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <s.icon className="w-5 h-5 text-accent" />
                </div>
                <span className="text-sm font-medium text-foreground">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinancialSection;
