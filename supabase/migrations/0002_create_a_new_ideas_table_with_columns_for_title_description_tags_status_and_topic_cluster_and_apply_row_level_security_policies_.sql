-- Create the ideas table to store content ideas
CREATE TABLE public.ideas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  tags TEXT[],
  status TEXT DEFAULT 'New Idea'::text,
  topic_cluster TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CONSTRAINT ideas_status_check CHECK (status IN ('New Idea', 'In Progress', 'Ready for Review', 'Done'))
);

-- Enable Row Level Security (RLS) for the new table
ALTER TABLE public.ideas ENABLE ROW LEVEL SECURITY;

-- Create policies to ensure users can only manage their own ideas
CREATE POLICY "Users can view their own ideas" ON public.ideas
FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own ideas" ON public.ideas
FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own ideas" ON public.ideas
FOR UPDATE TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own ideas" ON public.ideas
FOR DELETE TO authenticated USING (auth.uid() = user_id);