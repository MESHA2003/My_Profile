import {
  Globe, Server, Shield, Smartphone, Monitor, Database,
  Terminal, FileText, TrendingUp, LayoutDashboard
} from "lucide-react";

const competencies = [
  { icon: Globe, title: "Full-Stack Web Development", desc: "End-to-end web applications with Django, React, and Vue.js" },
  { icon: Server, title: "RESTful API Architecture", desc: "Scalable API design with DRF, JWT auth, and security best practices" },
  { icon: Shield, title: "Auth & Access Control", desc: "Role-based authentication, permissions, and secure session management" },
  { icon: Smartphone, title: "Mobile App Development", desc: "Cross-platform applications with React Native" },
  { icon: Monitor, title: "Desktop Engineering", desc: "Administrative dashboards and data systems with PyQt" },
  { icon: Database, title: "Database Design", desc: "PostgreSQL schema design, query optimization, and data integrity" },
  { icon: Terminal, title: "Linux Server Admin", desc: "Server configuration, Nginx, Gunicorn, and production hardening" },
  { icon: LayoutDashboard, title: "Production Deployment", desc: "Docker containerization and deployment optimization" },
  { icon: TrendingUp, title: "Financial Systems Analysis", desc: "Market analysis, risk management, and data-driven decisions" },
  { icon: FileText, title: "Technical Documentation", desc: "System design documents, API specs, and architecture diagrams" },
];

const CompetenciesSection = () => {
  return (
    <section id="competencies" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Core <span className="text-gradient">Competencies</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            A comprehensive skill set spanning the full software development lifecycle.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {competencies.map((c) => (
            <div
              key={c.title}
              className="group p-5 rounded-xl bg-card border border-border card-hover cursor-default"
            >
              <c.icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-sm text-foreground mb-1">{c.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity">
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompetenciesSection;
