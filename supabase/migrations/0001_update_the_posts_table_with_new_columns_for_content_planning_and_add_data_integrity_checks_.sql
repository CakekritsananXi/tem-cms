-- Add 'type', 'pillar', and 'description' columns to the posts table
ALTER TABLE public.posts
ADD COLUMN type TEXT,
ADD COLUMN pillar TEXT,
ADD COLUMN description TEXT;

-- Add check constraints for 'type' and 'status' for data integrity
-- This ensures only valid values can be entered into these columns
ALTER TABLE public.posts
ADD CONSTRAINT posts_type_check CHECK (type IN ('blog', 'social', 'email', 'video', 'podcast')),
ADD CONSTRAINT posts_status_check CHECK (status IN ('draft', 'scheduled', 'review', 'published'));