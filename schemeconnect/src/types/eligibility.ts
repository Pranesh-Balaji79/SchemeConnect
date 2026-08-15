import { Scheme, StudentProfile } from './database';

export interface EligibilityInput {
  education_level?: string;
  district?: string;
  income?: number; // annual income in INR
  income_range?: string;
  community?: string;
  gender?: string;
  first_generation?: boolean;
  government_school?: boolean;
  disability?: boolean;
  institution_type?: string;
  academic_percentage?: number;
}

export interface CriteriaMatchResult {
  criterion: string;
  label: string;
  label_ta: string;
  status: 'matched' | 'unmatched' | 'missing' | 'not_applicable';
  reason?: string;
  reason_ta?: string;
}

export interface SchemeMatchResult {
  scheme: Scheme;
  match_score: number; // 0 - 100 percentage
  status: 'Highly Eligible' | 'Moderately Eligible' | 'Not Eligible' | 'More Info Needed';
  matched_criteria: string[];
  unmatched_criteria: string[];
  missing_information: string[];
  detailed_breakdown: CriteriaMatchResult[];
  explanation: string;
  explanation_ta: string;
}

export interface EligibilityEvaluationResponse {
  total_evaluated: number;
  eligible_count: number;
  matches: SchemeMatchResult[];
  profile_summary: Partial<StudentProfile>;
}
