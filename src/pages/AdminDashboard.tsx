import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Plus, Users, BarChart3, HelpCircle, Loader2, Trash2 } from "lucide-react";

interface Student {
  id: string;
  full_name: string;
  email: string;
  created_at: string;
}

interface CareerResult {
  id: string;
  suggested_career: string;
  reason: string;
  created_at: string;
  students: { full_name: string; email: string } | null;
}

const AdminDashboard = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [results, setResults] = useState<CareerResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [newQuestion, setNewQuestion] = useState("");
  const [newOptions, setNewOptions] = useState(["", "", "", "", ""]);
  const [newCategory, setNewCategory] = useState("general");
  const [addingQuestion, setAddingQuestion] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const adminUser = sessionStorage.getItem("admin_user");

  useEffect(() => {
    if (!adminUser) {
      navigate("/admin-login");
      return;
    }
    fetchData();
  }, [adminUser, navigate]);

  const fetchData = async () => {
    // We need to sign in as a service role or use anon for reads
    // Since RLS allows anyone to read students and results, this works
    const [studentsRes, resultsRes] = await Promise.all([
      supabase.from("students").select("*").order("created_at", { ascending: false }),
      supabase.from("career_results").select("*, students(full_name, email)").order("created_at", { ascending: false }),
    ]);

    if (studentsRes.data) setStudents(studentsRes.data);
    if (resultsRes.data) {
      setResults(resultsRes.data.map(r => ({
        ...r,
        students: Array.isArray(r.students) ? r.students[0] || null : r.students,
      })));
    }
    setLoading(false);
  };

  const handleAddQuestion = async () => {
    const filledOptions = newOptions.filter((o) => o.trim());
    if (!newQuestion.trim() || filledOptions.length < 2) {
      toast({ title: "Please fill in the question and at least 2 options", variant: "destructive" });
      return;
    }

    setAddingQuestion(true);
    const { error } = await supabase.from("questions").insert({
      question_text: newQuestion.trim(),
      options: filledOptions,
      category: newCategory,
    });

    if (error) {
      toast({ title: "Error adding question", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Question added successfully!" });
      setNewQuestion("");
      setNewOptions(["", "", "", "", ""]);
      setNewCategory("general");
    }
    setAddingQuestion(false);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_user");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" onClick={() => navigate("/")} className="text-muted-foreground hover:text-foreground">
            <ArrowLeft className="mr-2 h-4 w-4" /> Home
          </Button>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Admin: <strong className="text-foreground capitalize">{adminUser}</strong></span>
            <Button variant="outline" size="sm" onClick={handleLogout}>Logout</Button>
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{students.length}</p>
                  <p className="text-sm text-muted-foreground">Total Students</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "var(--gradient-warm)" }}>
                  <BarChart3 className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{results.length}</p>
                  <p className="text-sm text-muted-foreground">Assessments Done</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-secondary">
                  <HelpCircle className="h-6 w-6 text-foreground" />
                </div>
                <div>
                  <p className="text-2xl font-bold">15+</p>
                  <p className="text-sm text-muted-foreground">Questions</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="students" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="results">Career Results</TabsTrigger>
            <TabsTrigger value="questions">Add Questions</TabsTrigger>
          </TabsList>

          <TabsContent value="students">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Registered Students</CardTitle>
                <CardDescription>All students who have signed up</CardDescription>
              </CardHeader>
              <CardContent>
                {students.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No students registered yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-2 font-semibold text-muted-foreground">Name</th>
                          <th className="text-left py-3 px-2 font-semibold text-muted-foreground">Email</th>
                          <th className="text-left py-3 px-2 font-semibold text-muted-foreground">Joined</th>
                        </tr>
                      </thead>
                      <tbody>
                        {students.map((s) => (
                          <tr key={s.id} className="border-b last:border-0">
                            <td className="py-3 px-2 font-medium">{s.full_name}</td>
                            <td className="py-3 px-2 text-muted-foreground">{s.email}</td>
                            <td className="py-3 px-2 text-muted-foreground">{new Date(s.created_at).toLocaleDateString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="results">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Career Suggestions</CardTitle>
                <CardDescription>All career assessments completed by students</CardDescription>
              </CardHeader>
              <CardContent>
                {results.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No assessments completed yet.</p>
                ) : (
                  <div className="space-y-4">
                    {results.map((r) => (
                      <div key={r.id} className="p-4 rounded-xl bg-secondary/50 border border-border">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-semibold">{r.students?.full_name || "Unknown"}</p>
                            <p className="text-sm text-muted-foreground">{r.students?.email}</p>
                          </div>
                          <span className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</span>
                        </div>
                        <div className="mt-2">
                          <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold" style={{ background: "var(--gradient-primary)", color: "white" }}>
                            {r.suggested_career}
                          </span>
                          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{r.reason}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="questions">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Add New Question</CardTitle>
                <CardDescription>Add more questions to the career assessment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Question</Label>
                  <Input
                    value={newQuestion}
                    onChange={(e) => setNewQuestion(e.target.value)}
                    placeholder="Enter the question text"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="e.g., interest, skills, values"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Options (at least 2)</Label>
                  {newOptions.map((opt, i) => (
                    <Input
                      key={i}
                      value={opt}
                      onChange={(e) => {
                        const updated = [...newOptions];
                        updated[i] = e.target.value;
                        setNewOptions(updated);
                      }}
                      placeholder={`Option ${i + 1}`}
                    />
                  ))}
                </div>
                <Button
                  onClick={handleAddQuestion}
                  disabled={addingQuestion}
                  style={{ background: "var(--gradient-primary)" }}
                  className="font-semibold"
                >
                  {addingQuestion ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
                  Add Question
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
