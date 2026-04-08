import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Trophy, Sparkles } from "lucide-react";

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state as { career: string; reason: string } | null;

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">No result found. Please take the assessment first.</p>
          <Button onClick={() => navigate("/assessment")} style={{ background: "var(--gradient-primary)" }}>
            Take Assessment
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="max-w-2xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
        </Button>

        <div className="text-center mb-8 animate-fade-in-up">
          <div className="mx-auto mb-6 w-20 h-20 rounded-full flex items-center justify-center animate-pulse-glow" style={{ background: "var(--gradient-warm)" }}>
            <Trophy className="h-10 w-10 text-accent-foreground" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Career Match</h1>
          <p className="text-muted-foreground">Based on your unique answers and interests</p>
        </div>

        <Card className="glass-card animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <CardHeader className="text-center pb-2">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles className="h-5 w-5 text-accent" />
              <span className="text-sm font-semibold text-accent uppercase tracking-wider">Recommended Career</span>
              <Sparkles className="h-5 w-5 text-accent" />
            </div>
            <CardTitle className="text-2xl md:text-3xl gradient-text">
              {result.career}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mt-4 p-6 rounded-xl bg-secondary/50">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <span className="w-1 h-6 rounded-full" style={{ background: "var(--gradient-primary)" }} />
                Why This Career?
              </h3>
              <p className="text-muted-foreground leading-relaxed">{result.reason}</p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <Button onClick={() => navigate("/assessment")} variant="outline" className="font-semibold">
            Retake Assessment
          </Button>
          <Button onClick={() => navigate("/")} style={{ background: "var(--gradient-primary)" }} className="font-semibold">
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Result;
