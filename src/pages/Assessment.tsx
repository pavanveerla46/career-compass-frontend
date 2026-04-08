import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { suggestCareer } from "@/lib/careerEngine";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

interface Question {
  id: string;
  question_text: string;
  options: string[];
  category: string;
}

const Assessment = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/auth");
        return;
      }
      fetchQuestions();
    };
    checkAuth();
  }, [navigate]);

  const fetchQuestions = async () => {
    const { data, error } = await supabase.from("questions").select("*").order("created_at");
    if (error) {
      toast({ title: "Error loading questions", description: error.message, variant: "destructive" });
      return;
    }
    const parsed = (data || []).map((q) => ({
      ...q,
      options: Array.isArray(q.options) ? q.options as string[] : JSON.parse(q.options as string) as string[],
    }));
    setQuestions(parsed);
    setLoading(false);
  };

  const handleAnswer = (answer: string) => {
    setAnswers((prev) => ({ ...prev, [questions[currentIndex].id]: answer }));
  };

  const handleNext = () => {
    if (!answers[questions[currentIndex].id]) {
      toast({ title: "Please select an answer", variant: "destructive" });
      return;
    }
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  };

  const handleSubmit = async () => {
    if (!answers[questions[currentIndex].id]) {
      toast({ title: "Please select an answer", variant: "destructive" });
      return;
    }
    setSubmitting(true);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error("Not authenticated");

      const { data: student } = await supabase
        .from("students")
        .select("id")
        .eq("user_id", session.user.id)
        .single();

      if (!student) throw new Error("Student profile not found");

      const result = suggestCareer(answers);

      const { error } = await supabase.from("career_results").insert({
        student_id: student.id,
        suggested_career: result.career,
        reason: result.reason,
        answers: answers,
      });

      if (error) throw error;

      navigate("/result", { state: result });
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const progress = ((currentIndex + 1) / questions.length) * 100;
  const current = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => currentIndex === 0 ? navigate("/") : handleBack()}
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>

        <div className="mb-8">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Question {currentIndex + 1} of {questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="glass-card animate-fade-in-up" key={current?.id}>
          <CardHeader>
            <CardDescription className="text-xs uppercase tracking-wider text-primary font-semibold">
              {current?.category}
            </CardDescription>
            <CardTitle className="text-xl md:text-2xl leading-relaxed">
              {current?.question_text}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {current?.options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(option)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 font-medium text-sm md:text-base ${
                  answers[current.id] === option
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-card hover:border-primary/40 text-foreground"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    answers[current.id] === option ? "border-primary bg-primary" : "border-muted-foreground/30"
                  }`}>
                    {answers[current.id] === option && <CheckCircle2 className="h-4 w-4 text-primary-foreground" />}
                  </div>
                  {option}
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        <div className="mt-8 flex justify-end">
          {isLast ? (
            <Button
              onClick={handleSubmit}
              disabled={submitting}
              className="px-8 font-semibold"
              style={{ background: "var(--gradient-primary)" }}
            >
              {submitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              {submitting ? "Analyzing..." : "Get My Career Match"}
            </Button>
          ) : (
            <Button onClick={handleNext} className="px-8 font-semibold" style={{ background: "var(--gradient-primary)" }}>
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Assessment;
