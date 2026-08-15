export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = 'user' | 'admin';

export type SchemeVerificationStatus = 'verified' | 'needs_review' | 'expired' | 'demo';

export type ApplicationStatus =
  | 'Interested'
  | 'Planning to Apply'
  | 'Documents Preparing'
  | 'Applied'
  | 'Under Review'
  | 'Approved'
  | 'Rejected'
  | 'Completed';

export interface Profile {
  id: string;
  email: string;
  display_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface StudentProfile {
  user_id: string;
  name: string;
  education_level: string; // 'School (6-10)', 'Higher Secondary (11-12)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Doctorate (PhD)'
  district: string;
  income_range: string; // '< 1 Lakh', '1 - 2.5 Lakhs', '2.5 - 5 Lakhs', '5 - 8 Lakhs', '> 8 Lakhs'
  community: string; // 'OC', 'BC', 'BCM', 'MBC', 'DNC', 'SC', 'SCA', 'ST'
  gender: string; // 'Male', 'Female', 'Transgender', 'All'
  first_gen: boolean;
  disability: boolean;
  government_school: boolean;
  institution_type: string; // 'Government', 'Government Aided', 'Self Financing', 'Central University', 'Other'
  preferred_language: 'en' | 'ta';
  created_at?: string;
  updated_at?: string;
}

export interface Scheme {
  id: string;
  name: string;
  name_ta?: string;
  slug: string;
  description: string;
  description_ta?: string;
  short_description: string;
  short_description_ta?: string;
  department: string;
  department_ta?: string;
  category: string; // 'Scholarships', 'Financial Assistance', 'Higher Education', 'School Students', 'College Students', 'First-Generation', 'Hostel Support', 'Disability Support'
  category_ta?: string;
  education_level: string[]; // ['School', 'College', 'UG', 'PG', 'Diploma']
  state: string;
  district_scope: string; // 'All Districts' or specific
  income_limit: number | null; // in Rupees per annum
  age_limit_min?: number | null;
  age_limit_max?: number | null;
  gender: 'All' | 'Female' | 'Male' | 'Transgender';
  community: string[]; // ['All', 'BC', 'MBC', 'SC', 'ST', 'Minorities']
  academic_requirement?: string;
  academic_requirement_ta?: string;
  first_generation_required: boolean;
  government_school_required: boolean;
  disability_requirement: boolean;
  benefits: string;
  benefits_ta?: string;
  financial_benefit_amount?: number | null;
  documents: string[];
  documents_ta?: string[];
  how_to_apply?: string[];
  how_to_apply_ta?: string[];
  application_start: string | null;
  application_end: string | null;
  application_url: string;
  official_website: string;
  status: 'Active' | 'Upcoming' | 'Expiring Soon' | 'Expired';
  verification_status: SchemeVerificationStatus;
  official_source: string;
  source_url: string;
  last_verified: string;
  verified_by?: string | null;
  verification_notes?: string | null;
  view_count?: number;
  save_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface SavedScheme {
  id: string;
  user_id: string;
  scheme_id: string;
  saved_at: string;
  scheme?: Scheme;
}

export interface SchemeApplication {
  id: string;
  user_id: string;
  scheme_id: string;
  status: ApplicationStatus;
  notes: string | null;
  applied_date?: string | null;
  deadline?: string | null;
  updated_at: string;
  scheme?: Scheme;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  title_ta?: string;
  message: string;
  message_ta?: string;
  type: 'deadline' | 'scheme_update' | 'eligibility' | 'system';
  read: boolean;
  link?: string;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  language?: 'en' | 'ta';
  timestamp: string;
  actions?: Array<{
    type: string;
    label: string;
    label_ta?: string;
    scheme_id?: string;
    slug?: string;
    url?: string;
    action_type?: 'route' | 'api' | 'external';
  }>;
  schemes?: Partial<Scheme>[];
  score_breakdown?: {
    scheme_name: string;
    score: number;
    matched: string[];
    unmatched: string[];
    missing: string[];
  }[];
}

export interface ChatHistoryRecord {
  id: string;
  user_id: string;
  language: 'en' | 'ta';
  messages: ChatMessage[];
  created_at: string;
  updated_at: string;
}
