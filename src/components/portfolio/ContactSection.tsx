import { useState } from "react";
import { Mail, Phone, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const availability = [
  "Full-Stack Development Projects",
  "System Architecture Consulting",
  "Backend API Development",
  "Mobile Application Engineering",
  "Enterprise & Government Systems",
];

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/20c4b0016bd020f7f508371976484513",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
          }),
        }
      );

      if (response.ok) {
        setSubmitted(true);

        toast({
          title: "✅ Message Sent!",
          description: "Your message has been delivered successfully.",
        });

        setName("");
        setEmail("");
        setSubject("");
        setMessage("");

        setTimeout(() => setSubmitted(false), 3000);
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <section id="contact" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Let's discuss how I can help bring your project to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 bg-card p-8 rounded-2xl border border-border/50 shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.15)] backdrop-blur-sm transition-all duration-500 hover:shadow-[0_25px_70px_-15px_hsl(var(--primary)/0.25)] hover:-translate-y-1"
            style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="group">
                <Label htmlFor="name" className="text-sm font-medium">
                  Name
                </Label>
                <Input
                  id="name"
                  placeholder="Your name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 bg-background/50 border-border/50 transition-all duration-300 focus:shadow-[0_0_20px_hsl(var(--primary)/0.15)] focus:-translate-y-0.5"
                />
              </div>

              <div className="group">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 bg-background/50 border-border/50 transition-all duration-300 focus:shadow-[0_0_20px_hsl(var(--primary)/0.15)] focus:-translate-y-0.5"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="subject" className="text-sm font-medium">
                Subject
              </Label>
              <Input
                id="subject"
                placeholder="Project inquiry"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1.5 bg-background/50 border-border/50 transition-all duration-300 focus:shadow-[0_0_20px_hsl(var(--primary)/0.15)] focus:-translate-y-0.5"
              />
            </div>

            <div>
              <Label htmlFor="message" className="text-sm font-medium">
                Message
              </Label>
              <Textarea
                id="message"
                placeholder="Tell me about your project..."
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 bg-background/50 border-border/50 transition-all duration-300 focus:shadow-[0_0_20px_hsl(var(--primary)/0.15)] focus:-translate-y-0.5"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className={`w-full gap-2 transition-all duration-500 shadow-[0_8px_30px_hsl(var(--primary)/0.3)] hover:shadow-[0_12px_40px_hsl(var(--primary)/0.4)] hover:-translate-y-0.5 ${
                submitted ? "scale-[1.02]" : ""
              }`}
              disabled={submitted}
            >
              {submitted ? (
                <>
                  <CheckCircle size={18} className="animate-scale-in" />
                  Message Sent!
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </Button>
          </form>

          {/* Info */}
          <div className="space-y-8">
            <div className="bg-card p-6 rounded-2xl border border-border/50 shadow-[0_10px_40px_-10px_hsl(var(--primary)/0.1)] transition-all duration-300 hover:shadow-[0_15px_50px_-10px_hsl(var(--primary)/0.2)] hover:-translate-y-1">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Direct Contact
              </h3>
              <div className="space-y-3">
                <a
                  href="mailto:meshackezramandia@gmail.com"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <div className="p-2 rounded-lg bg-primary/10 shadow-[0_4px_15px_hsl(var(--primary)/0.15)]">
                    <Mail size={18} className="text-primary" />
                  </div>
                  meshackezramandia@gmail.com
                </a>

                <a
                  href="https://wa.me/255789003336"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <div className="p-2 rounded-lg bg-primary/10 shadow-[0_4px_15px_hsl(var(--primary)/0.15)]">
                    <Phone size={18} className="text-primary" />
                  </div>
                  +255 789 003 336
                </a>
              </div>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border/50 shadow-[0_10px_40px_-10px_hsl(var(--primary)/0.1)] transition-all duration-300 hover:shadow-[0_15px_50px_-10px_hsl(var(--primary)/0.2)] hover:-translate-y-1">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Available For
              </h3>
              <ul className="space-y-3">
                {availability.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-muted-foreground group"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary shrink-0 shadow-[0_0_8px_hsl(var(--primary)/0.5)] group-hover:shadow-[0_0_12px_hsl(var(--primary)/0.7)] transition-shadow" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;