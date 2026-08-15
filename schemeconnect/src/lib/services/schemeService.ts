import { INITIAL_SCHEMES } from '@/lib/data/schemesData';
import { Scheme, SavedScheme, SchemeApplication, Notification } from '@/types/database';
import { EligibilityInput, SchemeMatchResult } from '@/types/eligibility';
import { rankSchemesByEligibility } from '@/lib/eligibility/matcher';

// In-memory / server state store for active development & seamless offline reliability
let localSchemes: Scheme[] = [...INITIAL_SCHEMES];
const localSavedSchemes: Map<string, Set<string>> = new Map(); // userId -> Set of schemeIds
const localApplications: Map<string, Map<string, SchemeApplication>> = new Map(); // userId -> Map of schemeId -> Application
const localNotifications: Map<string, Notification[]> = new Map();

// Helper to initialize demo user data
const DEFAULT_USER_ID = 'demo-user-123';
localSavedSchemes.set(DEFAULT_USER_ID, new Set(['tn-sch-001', 'tn-sch-003']));
localApplications.set(
  DEFAULT_USER_ID,
  new Map([
    [
      'tn-sch-001',
      {
        id: 'app-001',
        user_id: DEFAULT_USER_ID,
        scheme_id: 'tn-sch-001',
        status: 'Documents Preparing',
        notes: 'Need to get Bonafide from college office.',
        applied_date: '2026-08-01',
        deadline: '2026-09-30',
        updated_at: new Date().toISOString()
      }
    ]
  ])
);

export async function getAllSchemes(): Promise<Scheme[]> {
  return localSchemes;
}

export async function getSchemeBySlug(slug: string): Promise<Scheme | null> {
  const scheme = localSchemes.find(s => s.slug === slug || s.id === slug);
  return scheme || null;
}

export async function getSchemeById(id: string): Promise<Scheme | null> {
  const scheme = localSchemes.find(s => s.id === id);
  return scheme || null;
}

export interface SchemeFilterParams {
  query?: string;
  category?: string;
  education_level?: string;
  gender?: string;
  community?: string;
  government_school?: boolean;
  first_generation?: boolean;
  disability?: boolean;
  status?: string;
  max_income?: number;
  sortBy?: 'relevance' | 'deadline' | 'popular' | 'amount';
}

export async function searchAndFilterSchemes(params: SchemeFilterParams): Promise<Scheme[]> {
  let results = [...localSchemes];

  if (params.query) {
    const q = params.query.toLowerCase().trim();
    results = results.filter(
      s =>
        s.name.toLowerCase().includes(q) ||
        (s.name_ta && s.name_ta.includes(q)) ||
        s.short_description.toLowerCase().includes(q) ||
        (s.short_description_ta && s.short_description_ta.includes(q)) ||
        s.department.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.benefits.toLowerCase().includes(q)
    );
  }

  if (params.category && params.category !== 'All') {
    results = results.filter(s => s.category.toLowerCase() === params.category!.toLowerCase());
  }

  if (params.education_level && params.education_level !== 'All') {
    results = results.filter(s =>
      s.education_level.some(e => e.toLowerCase().includes(params.education_level!.toLowerCase()))
    );
  }

  if (params.gender && params.gender !== 'All') {
    results = results.filter(s => s.gender === 'All' || s.gender.toLowerCase() === params.gender!.toLowerCase());
  }

  if (params.community && params.community !== 'All') {
    results = results.filter(
      s => s.community.includes('All') || s.community.includes(params.community!.toUpperCase())
    );
  }

  if (params.government_school === true) {
    results = results.filter(s => s.government_school_required === true);
  }

  if (params.first_generation === true) {
    results = results.filter(s => s.first_generation_required === true);
  }

  if (params.disability === true) {
    results = results.filter(s => s.disability_requirement === true);
  }

  if (params.status && params.status !== 'All') {
    results = results.filter(s => s.status.toLowerCase() === params.status!.toLowerCase());
  }

  if (params.max_income !== undefined && params.max_income !== null) {
    results = results.filter(s => s.income_limit === null || s.income_limit >= params.max_income!);
  }

  // Sorting
  if (params.sortBy === 'deadline') {
    results.sort((a, b) => {
      if (!a.application_end) return 1;
      if (!b.application_end) return -1;
      return new Date(a.application_end).getTime() - new Date(b.application_end).getTime();
    });
  } else if (params.sortBy === 'popular') {
    results.sort((a, b) => (b.view_count || 0) - (a.view_count || 0));
  } else if (params.sortBy === 'amount') {
    results.sort((a, b) => (b.financial_benefit_amount || 0) - (a.financial_benefit_amount || 0));
  }

  return results;
}

export async function getRecommendationsForProfile(input: EligibilityInput): Promise<SchemeMatchResult[]> {
  const all = await getAllSchemes();
  return rankSchemesByEligibility(all, input);
}

export async function getSavedSchemes(userId: string = DEFAULT_USER_ID): Promise<Scheme[]> {
  const set = localSavedSchemes.get(userId) || new Set();
  return localSchemes.filter(s => set.has(s.id));
}

export async function saveScheme(schemeId: string, userId: string = DEFAULT_USER_ID): Promise<boolean> {
  if (!localSavedSchemes.has(userId)) {
    localSavedSchemes.set(userId, new Set());
  }
  const set = localSavedSchemes.get(userId)!;
  set.add(schemeId);
  return true;
}

export async function removeSavedScheme(schemeId: string, userId: string = DEFAULT_USER_ID): Promise<boolean> {
  const set = localSavedSchemes.get(userId);
  if (set) {
    set.delete(schemeId);
  }
  return true;
}

export async function isSchemeSaved(schemeId: string, userId: string = DEFAULT_USER_ID): Promise<boolean> {
  const set = localSavedSchemes.get(userId);
  return set ? set.has(schemeId) : false;
}

export async function getApplications(userId: string = DEFAULT_USER_ID): Promise<SchemeApplication[]> {
  const map = localApplications.get(userId);
  if (!map) return [];
  const list: SchemeApplication[] = [];
  for (const [schemeId, app] of map.entries()) {
    const scheme = localSchemes.find(s => s.id === schemeId);
    list.push({ ...app, scheme });
  }
  return list;
}

export async function updateApplication(
  schemeId: string,
  status: SchemeApplication['status'],
  notes: string = '',
  userId: string = DEFAULT_USER_ID
): Promise<SchemeApplication> {
  if (!localApplications.has(userId)) {
    localApplications.set(userId, new Map());
  }
  const map = localApplications.get(userId)!;
  const scheme = localSchemes.find(s => s.id === schemeId);
  const updated: SchemeApplication = {
    id: `app-${Date.now()}`,
    user_id: userId,
    scheme_id: schemeId,
    status,
    notes,
    deadline: scheme?.application_end || null,
    updated_at: new Date().toISOString(),
    scheme
  };
  map.set(schemeId, updated);
  return updated;
}

export async function getNotifications(userId: string = DEFAULT_USER_ID): Promise<Notification[]> {
  const notifs = localNotifications.get(userId) || [
    {
      id: 'notif-1',
      user_id: userId,
      title: '7.5% Govt School Horizontal Reservation',
      title_ta: '7.5% அரசு பள்ளி இடஒதுக்கீடு கலந்தாய்வு',
      message: 'Counseling registration is closing soon on August 31, 2026. Keep your BEO bonafide certificate ready!',
      message_ta: 'விண்ணப்ப பதிவு ஆகஸ்ட் 31 உடன் முடிவடைகிறது. சான்றிதழ்களை தயார் நிலையில் வைக்கவும்!',
      type: 'deadline',
      read: false,
      link: '/schemes/7-point-5-percent-govt-school-reservation',
      created_at: new Date(Date.now() - 3600000 * 4).toISOString()
    },
    {
      id: 'notif-2',
      user_id: userId,
      title: 'Pudhumai Penn Scheme Renewal Active',
      title_ta: 'புதுமைப் பெண் திட்டம் புதுப்பித்தல்',
      message: 'EMIS verification window for 2026-27 batch is now open for registered colleges.',
      message_ta: '2026-27 கல்வி ஆண்டுக்கான EMIS சரிபார்ப்பு தொடங்கப்பட்டுள்ளது.',
      type: 'scheme_update',
      read: false,
      link: '/schemes/pudhumai-penn-scheme',
      created_at: new Date(Date.now() - 3600000 * 24).toISOString()
    }
  ];
  return notifs;
}

export async function createSchemeAdmin(newScheme: Partial<Scheme>): Promise<Scheme> {
  const scheme: Scheme = {
    id: `tn-sch-${Date.now()}`,
    name: newScheme.name || 'Untitled Scheme',
    slug: newScheme.slug || `scheme-${Date.now()}`,
    description: newScheme.description || '',
    short_description: newScheme.short_description || '',
    department: newScheme.department || 'Government of Tamil Nadu',
    category: newScheme.category || 'Scholarships',
    education_level: newScheme.education_level || ['College Students'],
    state: 'Tamil Nadu',
    district_scope: newScheme.district_scope || 'All Districts',
    income_limit: newScheme.income_limit || null,
    gender: newScheme.gender || 'All',
    community: newScheme.community || ['All'],
    first_generation_required: newScheme.first_generation_required || false,
    government_school_required: newScheme.government_school_required || false,
    disability_requirement: newScheme.disability_requirement || false,
    benefits: newScheme.benefits || '',
    financial_benefit_amount: newScheme.financial_benefit_amount || null,
    documents: newScheme.documents || ['Aadhaar Card', 'College Bonafide Certificate'],
    application_start: newScheme.application_start || null,
    application_end: newScheme.application_end || null,
    application_url: newScheme.application_url || 'https://tn.gov.in',
    official_website: newScheme.official_website || 'https://tn.gov.in',
    status: newScheme.status || 'Active',
    verification_status: newScheme.verification_status || 'verified',
    official_source: newScheme.official_source || 'Government of Tamil Nadu Portal',
    source_url: newScheme.source_url || 'https://tn.gov.in',
    last_verified: new Date().toISOString().split('T')[0],
    view_count: 1,
    save_count: 0
  };
  localSchemes.unshift(scheme);
  return scheme;
}
