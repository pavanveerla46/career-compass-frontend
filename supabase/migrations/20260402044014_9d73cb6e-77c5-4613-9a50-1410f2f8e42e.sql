
DROP POLICY "Anyone can insert questions" ON public.questions;
CREATE POLICY "Authenticated users can insert questions" ON public.questions FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
