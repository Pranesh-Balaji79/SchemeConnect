-- SchemeConnect Database Migration
-- PostgreSQL / Supabase Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles Table (Extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  display_name TEXT,
  avatar_url TEXT,
  role TEXT CHECK (role IN ('user', 'admin')) NOT NULL DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 2. Student Profiles Table
CREATE TABLE IF NOT EXISTS public.student_profiles (
  user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT,
  education_level TEXT,
  district TEXT,
  income_range TEXT,
  community TEXT,
  gender TEXT,
  first_gen BOOLEAN DEFAULT false,
  disability BOOLEAN DEFAULT false,
  government_school BOOLEAN DEFAULT false,
  institution_type TEXT,
  preferred_language TEXT CHECK (preferred_language IN ('en', 'ta')) DEFAULT 'en',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 3. Schemes Master Table
CREATE TABLE IF NOT EXISTS public.schemes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  name_ta TEXT,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  description_ta TEXT,
  short_description TEXT NOT NULL,
  short_description_ta TEXT,
  department TEXT NOT NULL,
  department_ta TEXT,
  category TEXT NOT NULL,
  category_ta TEXT,
  education_level TEXT[] NOT NULL DEFAULT '{}',
  state TEXT NOT NULL DEFAULT 'Tamil Nadu',
  district_scope TEXT NOT NULL DEFAULT 'All Districts',
  income_limit NUMERIC,
  age_limit_min INTEGER,
  age_limit_max INTEGER,
  gender TEXT NOT NULL DEFAULT 'All',
  community TEXT[] NOT NULL DEFAULT '{"All"}',
  academic_requirement TEXT,
  academic_requirement_ta TEXT,
  first_generation_required BOOLEAN NOT NULL DEFAULT false,
  government_school_required BOOLEAN NOT NULL DEFAULT false,
  disability_requirement BOOLEAN NOT NULL DEFAULT false,
  benefits TEXT NOT NULL,
  benefits_ta TEXT,
  financial_benefit_amount NUMERIC,
  documents TEXT[] NOT NULL DEFAULT '{}',
  documents_ta TEXT[] NOT NULL DEFAULT '{}',
  how_to_apply TEXT[] NOT NULL DEFAULT '{}',
  how_to_apply_ta TEXT[] NOT NULL DEFAULT '{}',
  application_start DATE,
  application_end DATE,
  application_url TEXT NOT NULL,
  official_website TEXT NOT NULL,
  status TEXT CHECK (status IN ('Active', 'Upcoming', 'Expiring Soon', 'Expired')) NOT NULL DEFAULT 'Active',
  verification_status TEXT CHECK (verification_status IN ('verified', 'needs_review', 'expired', 'demo')) NOT NULL DEFAULT 'verified',
  official_source TEXT NOT NULL,
  source_url TEXT NOT NULL,
  last_verified DATE NOT NULL DEFAULT CURRENT_DATE,
  verified_by UUID REFERENCES public.profiles(id),
  verification_notes TEXT,
  view_count INTEGER DEFAULT 0,
  save_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 4. Saved Schemes Table
CREATE TABLE IF NOT EXISTS public.saved_schemes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  scheme_id TEXT NOT NULL REFERENCES public.schemes(id) ON DELETE CASCADE,
  saved_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id, scheme_id)
);

-- 5. Scheme Applications Tracker Table
CREATE TABLE IF NOT EXISTS public.scheme_applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  scheme_id TEXT NOT NULL REFERENCES public.schemes(id) ON DELETE CASCADE,
  status TEXT CHECK (status IN (
    'Interested',
    'Planning to Apply',
    'Documents Preparing',
    'Applied',
    'Under Review',
    'Approved',
    'Rejected',
    'Completed'
  )) NOT NULL DEFAULT 'Interested',
  notes TEXT,
  applied_date DATE,
  deadline DATE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id, scheme_id)
);

-- 6. Notifications Table
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  title_ta TEXT,
  message TEXT NOT NULL,
  message_ta TEXT,
  type TEXT NOT NULL DEFAULT 'system',
  read BOOLEAN NOT NULL DEFAULT false,
  link TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 7. Chat History Table
CREATE TABLE IF NOT EXISTS public.chat_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  language TEXT CHECK (language IN ('en', 'ta')) NOT NULL DEFAULT 'en',
  messages JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheme_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_history ENABLE ROW LEVEL SECURITY;

-- Public read access for verified schemes
CREATE POLICY "Public schemes are viewable by everyone" 
  ON public.schemes FOR SELECT USING (true);

-- Admin CRUD for schemes
CREATE POLICY "Admins can insert/update schemes"
  ON public.schemes FOR ALL
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'));

-- Users can read/write their own profile and records
CREATE POLICY "Users can manage own profile"
  ON public.profiles FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can manage own student profile"
  ON public.student_profiles FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own saved schemes"
  ON public.saved_schemes FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own applications"
  ON public.scheme_applications FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own notifications"
  ON public.notifications FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own chat history"
  ON public.chat_history FOR ALL USING (auth.uid() = user_id);
