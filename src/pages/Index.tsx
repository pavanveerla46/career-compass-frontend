import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GraduationCap, Target, ArrowRight, Shield } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-[-15%] left-[-5%] w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      {/* Header */}
      <header className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "var(--gradient-primary)" }}
          >
            {/* Your favicon as logo */}
            <img src="/favicon.ico" className="h-5 w-5" />
          </div>
          <span className="font-bold text-lg">Career Compass</span>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate("/admin-login")}
          className="text-muted-foreground hover:text-foreground"
        >
          <Shield className="mr-2 h-4 w-4" /> Admin
        </Button>
      </header>

      {/* Hero */}
      <section className="px-6 py-16 md:py-24 max-w-4xl mx-auto text-center">
        <div className="animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            <Target className="h-4 w-4" /> AI-Powered Career Assessment
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Discover Your <span className="gradient-text">Perfect Career</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Answer thoughtful questions about your interests, skills, and values.
            We'll match you with the career that fits you best — with clear reasoning.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate("/auth")}
              className="text-lg px-8 py-6 font-semibold"
              style={{ background: "var(--gradient-primary)" }}
            >
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 pb-20 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: GraduationCap,
              title: "For Students",
              description:
                "Tailored for students exploring career options after school or college.",
              gradient: "var(--gradient-primary)",
            },
            {
              icon: Target,
              title: "Smart Matching",
              description:
                "15+ carefully crafted questions analyze your unique strengths and interests.",
              gradient: "var(--gradient-warm)",
            },
            {
              icon: GraduationCap,
              title: "Clear Guidance",
              description:
                "Get a detailed career recommendation with strong reasoning behind it.",
              gradient: "var(--gradient-primary)",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="glass-card p-6 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: feature.gradient }}
              >
                <feature.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-sm text-muted-foreground border-t border-border">
        <p>© 2026 Career Compass. Helping students find their way.</p>
      </footer>
    </div>
  );
};

export default Index;