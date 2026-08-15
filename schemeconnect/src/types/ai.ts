import { Scheme } from './database';

export type AiIntentType =
  | 'SEARCH_SCHEMES'
  | 'FILTER_SCHEMES'
  | 'CHECK_ELIGIBILITY'
  | 'SHOW_SCHEME_DETAILS'
  | 'SAVE_SCHEME'
  | 'REMOVE_SAVED_SCHEME'
  | 'SHOW_SAVED_SCHEMES'
  | 'TRACK_APPLICATION'
  | 'SHOW_APPLICATIONS'
  | 'SHOW_DEADLINES'
  | 'SHOW_RECOMMENDATIONS'
  | 'COMPARE_SCHEMES'
  | 'EXPLAIN_SCHEME'
  | 'SHOW_REQUIRED_DOCUMENTS'
  | 'SHOW_APPLICATION_PROCESS'
  | 'CHANGE_LANGUAGE'
  | 'HELP'
  | 'GENERAL_QUERY';

export interface AiIntent {
  intent: AiIntentType;
  confidence: number;
  parameters: {
    query?: string;
    scheme_id?: string;
    scheme_slug?: string;
    category?: string;
    education_level?: string;
    community?: string;
    gender?: string;
    district?: string;
    income_max?: number;
    government_school?: boolean;
    first_generation?: boolean;
    disability?: boolean;
    language?: 'en' | 'ta';
    application_status?: string;
    scheme_names?: string[];
  };
}

export interface AiActionDescriptor {
  type:
    | 'VIEW_SCHEME'
    | 'SAVE_SCHEME'
    | 'UNSAVE_SCHEME'
    | 'CHECK_ELIGIBILITY'
    | 'TRACK_APPLICATION'
    | 'VIEW_OFFICIAL_SOURCE'
    | 'COMPARE_SCHEMES'
    | 'OPEN_EXPLORE'
    | 'OPEN_SAVED'
    | 'OPEN_APPLICATIONS';
  label: string;
  label_ta?: string;
  scheme_id?: string;
  slug?: string;
  url?: string;
}

export interface AiApiResponse {
  message: string;
  language: 'en' | 'ta';
  intent: AiIntentType;
  results?: Scheme[] | unknown;
  actions?: AiActionDescriptor[];
  metadata?: {
    verified_only?: boolean;
    total_found?: number;
    score_breakdown?: Array<{
      scheme_id: string;
      scheme_name: string;
      score: number;
    }>;
  };
}
