import { useState } from "react";

type Category = {
  name: string;
  items: { name: string; level: number }[];
};

const categories: Category[] = [
  {
    name: "Backend",
    items: [
      { name: "Django", level: 95 },
      { name: "Django REST Framework", level: 92 },
      { name: "PostgreSQL", level: 88 },
      { name: "JWT Authentication", level: 90 },
      { name: "API Security", level: 88 },
      { name: "Background Tasks", level: 82 },
      { name: "Query Optimization", level: 85 },
    ],
  },
  {
    name: "Frontend",
    items: [
      { name: "React", level: 88 },
      { name: "Vue.js", level: 82 },
      { name: "Component Architecture", level: 90 },
      { name: "State Management", level: 85 },
      { name: "Responsive UI/UX", level: 88 },
      { name: "API Integration", level: 90 },
    ],
  },
  {
    name: "Mobile",
    items: [
      { name: "React Native", level: 82 },
      { name: "Cross-Platform Arch.", level: 80 },
      { name: "Native Performance", level: 78 },
      { name: "Offline Data Handling", level: 75 },
      { name: "Secure Mobile Auth", level: 80 },
    ],
  },
  {
    name: "Desktop",
    items: [
      { name: "PyQt", level: 85 },
      { name: "Admin Dashboards", level: 88 },
      { name: "Inventory Systems", level: 82 },
      { name: "PDF & Excel Export", level: 80 },
      { name: "MVC Architecture", level: 85 },
    ],
  },
  {
    name: "Infrastructure",
    items: [
      { name: "Linux Server", level: 88 },
      { name: "Nginx", level: 85 },
      { name: "Gunicorn", level: 85 },
      { name: "Docker", level: 80 },
      { name: "Virtualization", level: 78 },
      { name: "Production Deploy", level: 88 },
    ],
  },
];

const TechStackSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="tech-stack" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Technical <span className="text-gradient">Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Deep expertise across the entire technology spectrum.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => setActive(i)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                i === active
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills */}
        <div className="max-w-2xl mx-auto space-y-4">
          {categories[active].items.map((item) => (
            <div key={item.name} className="group">
              <div className="flex justify-between mb-1.5">
                <span className="text-sm font-medium text-foreground">{item.name}</span>
                <span className="text-xs font-mono text-muted-foreground">{item.level}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-700"
                  style={{ width: `${item.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
