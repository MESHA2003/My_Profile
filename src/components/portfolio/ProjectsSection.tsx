import { ExternalLink, Github, Globe, Smartphone, Monitor } from "lucide-react";

const projects = [
  {
    title: "Bumbuli District Council – IT / Administrative Support",
    period: "June 2025 – Present",
    icon: Monitor,
    description: [
      "Managed ICT systems and tools for the council.",
      "Supported administrative tasks and data reporting using Excel and IT tools.",
      "Assisted in digitizing records and generating reports for inventory and operations.",
      "Performed various IT support and system maintenance tasks as needed.",
    ],
    github: null,
    type: "Professional Role",
  },
  {
    title: "CASFETA Zanzibar Information System",
    period: "Web Application",
    icon: Globe,
    description: [
      "Developed a web-based information system for CASFETA Zanzibar using Django & React.",
      "All project code and documentation are hosted on GitHub.",
    ],
    github: "https://github.com/MESHA2003/WebProject",
    type: "Web App",
  },
  {
    title: "Zamedis Mobile System – Health Drug Distribution App",
    period: "Mobile Application",
    icon: Smartphone,
    description: [
      "Designed a mobile system for distributing free government medicines (Albendazole, Praziquantel, Ivermectin) in Zanzibar.",
      "Developed front-end and back-end integration for managing distribution records.",
    ],
    github: "https://github.com/MESHA2003/ZAMEDIS-mobileApp",
    type: "Mobile App",
  },
  {
    title: "Bumbuli ICT Tools Inventory System",
    period: "Desktop Application (PyQt5)",
    icon: Monitor,
    description: [
      "Created a desktop admin panel to track ICT tools inventory.",
      "Features include add, delete, export to PDF/Excel, and dashboard analytics.",
    ],
    github: "https://github.com/MESHA2003/Bumbuli-POS-register-desktopApp",
    type: "Desktop App",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Accomplished <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real-world systems built with modern technologies across web, mobile, and desktop platforms.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="group rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 flex flex-col"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-primary/80 uppercase tracking-wider">
                      {project.type}
                    </span>
                    <h3 className="text-lg font-semibold text-foreground mt-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{project.period}</p>
                  </div>
                </div>

                <ul className="space-y-2 mb-6 flex-1">
                  {project.description.map((item, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-primary mt-1 shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors mt-auto"
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
