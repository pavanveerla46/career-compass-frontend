
-- Create questions table
CREATE TABLE public.questions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  question_text TEXT NOT NULL,
  options JSONB NOT NULL DEFAULT '[]',
  category TEXT NOT NULL DEFAULT 'general',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create students table
CREATE TABLE public.students (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create career_results table
CREATE TABLE public.career_results (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE NOT NULL,
  suggested_career TEXT NOT NULL,
  reason TEXT NOT NULL,
  answers JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.career_results ENABLE ROW LEVEL SECURITY;

-- Questions: anyone can read
CREATE POLICY "Anyone can read questions" ON public.questions FOR SELECT USING (true);
CREATE POLICY "Anyone can insert questions" ON public.questions FOR INSERT WITH CHECK (true);

-- Students: users can manage their own
CREATE POLICY "Users can view own student profile" ON public.students FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own student profile" ON public.students FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Career results: users can view/insert their own
CREATE POLICY "Users can view own results" ON public.career_results FOR SELECT USING (
  student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid())
);
CREATE POLICY "Users can insert own results" ON public.career_results FOR INSERT WITH CHECK (
  student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid())
);

-- Admin read all policies
CREATE POLICY "Anyone can read students" ON public.students FOR SELECT USING (true);
CREATE POLICY "Anyone can read results" ON public.career_results FOR SELECT USING (true);

-- Seed initial questions
INSERT INTO public.questions (question_text, options, category) VALUES
('What type of activities do you enjoy the most?', '["Solving puzzles and problems", "Creating art or designs", "Helping and teaching others", "Building or fixing things", "Analyzing data and numbers"]', 'interest'),
('Which subject do you find most interesting?', '["Mathematics", "Science", "Literature & Languages", "Computer Science", "Social Studies"]', 'academic'),
('How do you prefer to work?', '["Alone with deep focus", "In a team collaborating", "Leading and managing others", "Outdoors or in the field", "In a creative studio"]', 'workstyle'),
('What motivates you the most?', '["Financial success", "Making a difference in society", "Creative expression", "Innovation and discovery", "Job stability and security"]', 'motivation'),
('Which of these skills comes naturally to you?', '["Communication and writing", "Logical thinking", "Artistic creativity", "Physical coordination", "Empathy and listening"]', 'skills'),
('What kind of problems do you like to solve?', '["Technical/Engineering problems", "Human/Social problems", "Business/Financial problems", "Design/Aesthetic problems", "Scientific/Research problems"]', 'problem_solving'),
('Where do you see yourself working?', '["In a tech company", "In a hospital or clinic", "In a school or university", "In a creative agency", "Running my own business"]', 'environment'),
('How do you handle stress?', '["I stay calm and analytical", "I talk it out with others", "I get creative to find solutions", "I take physical action", "I plan and organize my way out"]', 'personality'),
('What do you do in your free time?', '["Read books or articles", "Draw, paint, or make music", "Volunteer or help others", "Play sports or outdoor activities", "Tinker with gadgets or code"]', 'hobby'),
('Which career value is most important to you?', '["High salary", "Work-life balance", "Making an impact", "Continuous learning", "Recognition and fame"]', 'values'),
('How comfortable are you with technology?', '["Very comfortable - I love tech", "Somewhat comfortable", "Neutral", "I prefer non-tech work", "I only use tech when necessary"]', 'tech_comfort'),
('What type of leader are you?', '["I lead by example", "I inspire and motivate", "I plan and strategize", "I prefer to follow", "I collaborate as equals"]', 'leadership'),
('How important is creativity in your ideal career?', '["Extremely important", "Very important", "Somewhat important", "Not very important", "Not important at all"]', 'creativity'),
('Do you prefer working with people or data?', '["Mostly people", "More people than data", "Equal balance", "More data than people", "Mostly data"]', 'people_vs_data'),
('How do you learn best?', '["Reading and researching", "Hands-on practice", "Watching demonstrations", "Group discussions", "Trial and error"]', 'learning_style');
