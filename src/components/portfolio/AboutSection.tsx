import { Code2, Monitor, Globe } from "lucide-react";
import profileImg from "@/assets/img1.jpg";

const stats = [
  { icon: Code2, label: "Technologies", value: "20+" },
  { icon: Globe, label: "Platforms", value: "4" },
  { icon: Monitor, label: "System Types", value: "Web · Mobile · Desktop" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo placeholder */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-72 h-72 lg:w-96 lg:h-96 rounded-2xl bg-muted glow-border overflow-hidden">
              <img src={profileImg} alt="Meshack Ezra Mandia" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
          </div>

          {/* Bio */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-[15px]">
              <p>
                I am a multidisciplinary Full-Stack Software Engineer specializing in backend architecture
                using Django, modern frontend development with React and Vue.js, cross-platform mobile
                applications built with React Native, and professional desktop systems developed using PyQt.
              </p>
              <p>
                My core strength lies in designing and implementing scalable application architectures that
                integrate secure APIs, optimized databases, responsive user interfaces, and reliable
                deployment infrastructures.
              </p>
              <p>
                Beyond software engineering, my analytical background in financial markets strengthens my
                strategic thinking, risk assessment, and decision-making precision — bringing both technical
                depth and structured creativity into every project.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-10">
              {stats.map((s) => (
                <div key={s.label} className="text-center p-4 rounded-xl bg-muted/50 border border-border">
                  <s.icon className="w-5 h-5 mx-auto mb-2 text-primary" />
                  <p className="text-lg font-bold text-foreground">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
