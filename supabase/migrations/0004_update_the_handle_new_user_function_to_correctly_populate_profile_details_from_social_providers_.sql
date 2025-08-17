CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE PLPGSQL
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, first_name, last_name, avatar_url)
  VALUES (
    new.id,
    -- Attempt to get first name from metadata, fallback to splitting full_name
    COALESCE(
      new.raw_user_meta_data ->> 'first_name',
      split_part(new.raw_user_meta_data ->> 'full_name', ' ', 1)
    ),
    -- Attempt to get last name from metadata, fallback to splitting full_name
    COALESCE(
      new.raw_user_meta_data ->> 'last_name',
      substring(new.raw_user_meta_data ->> 'full_name' from position(' ' in new.raw_user_meta_data ->> 'full_name') + 1)
    ),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  RETURN new;
END;
$$;