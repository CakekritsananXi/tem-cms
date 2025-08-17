-- Create a role type for team members
CREATE TYPE public.team_role AS ENUM ('admin', 'editor', 'viewer');

-- Create teams table
CREATE TABLE public.teams (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create team_members table
CREATE TABLE public.team_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id UUID REFERENCES public.teams(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.team_role NOT NULL DEFAULT 'viewer',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE (team_id, user_id)
);

-- Enable RLS for teams
ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;

-- Enable RLS for team_members
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;

-- Policies for teams
CREATE POLICY "Team members can view their own team" ON public.teams FOR SELECT TO authenticated USING (id IN (SELECT team_id FROM public.team_members WHERE user_id = auth.uid()));
CREATE POLICY "Team owners can update their team" ON public.teams FOR UPDATE TO authenticated USING (auth.uid() = owner_id) WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Team owners can delete their team" ON public.teams FOR DELETE TO authenticated USING (auth.uid() = owner_id);

-- Policies for team_members
CREATE POLICY "Users can view their own membership" ON public.team_members FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Team members can view other members" ON public.team_members FOR SELECT TO authenticated USING (team_id IN (SELECT team_id FROM public.team_members WHERE user_id = auth.uid()));
CREATE POLICY "Admins can add new members" ON public.team_members FOR INSERT TO authenticated WITH CHECK (team_id IN (SELECT team_id FROM public.team_members WHERE user_id = auth.uid() AND role = 'admin'));
CREATE POLICY "Admins can update and delete members" ON public.team_members FOR ALL TO authenticated USING (team_id IN (SELECT team_id FROM public.team_members WHERE user_id = auth.uid() AND role = 'admin'));

-- Update the handle_new_user function to automatically create a team for new users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE PLPGSQL
SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  new_team_id UUID;
  user_full_name TEXT;
BEGIN
  -- Create the user profile
  INSERT INTO public.profiles (id, first_name, last_name, avatar_url)
  VALUES (
    new.id,
    COALESCE(
      new.raw_user_meta_data ->> 'first_name',
      split_part(new.raw_user_meta_data ->> 'full_name', ' ', 1)
    ),
    COALESCE(
      new.raw_user_meta_data ->> 'last_name',
      substring(new.raw_user_meta_data ->> 'full_name' from position(' ' in new.raw_user_meta_data ->> 'full_name') + 1)
    ),
    new.raw_user_meta_data ->> 'avatar_url'
  );

  -- Determine user's full name for the team name
  user_full_name := COALESCE(
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'user_name',
    new.email
  );

  -- Create a new team for the user
  INSERT INTO public.teams (name, owner_id)
  VALUES (
    user_full_name || '''s Team',
    new.id
  ) RETURNING id INTO new_team_id;

  -- Add the user as an admin to their new team
  INSERT INTO public.team_members (team_id, user_id, role)
  VALUES (
    new_team_id,
    new.id,
    'admin'
  );

  RETURN new;
END;
$$;