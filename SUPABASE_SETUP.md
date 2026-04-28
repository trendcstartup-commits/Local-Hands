-- Run this SQL in your Supabase SQL Editor to set up the profiles table

CREATE TABLE public.profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_type TEXT NOT NULL CHECK (user_type IN ('worker', 'customer')),
  name TEXT NOT NULL,
  phone_number TEXT UNIQUE NOT NULL,
  aadhar_number TEXT,
  location TEXT,
  district TEXT,
  taluk TEXT,
  village TEXT,
  skills TEXT[],
  custom_skill TEXT,
  experience TEXT,
  bio TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Basic row-level security (Enable it in Supabase dashboard for production)
-- ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Public profiles can be viewed by everyone" ON public.profiles FOR SELECT USING (true);
-- CREATE POLICY "Users can edit their own profile" ON public.profiles FOR ALL USING (true);
