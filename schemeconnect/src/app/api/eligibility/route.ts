import { NextRequest, NextResponse } from 'next/server';
import { getAllSchemes } from '@/lib/services/schemeService';
import { rankSchemesByEligibility } from '@/lib/eligibility/matcher';
import { EligibilityInput } from '@/types/eligibility';

export async function POST(req: NextRequest) {
  try {
    const body: EligibilityInput = await req.json();
    const allSchemes = await getAllSchemes();

    const matches = rankSchemesByEligibility(allSchemes, body);
    const eligibleMatches = matches.filter(m => m.match_score >= 50);

    return NextResponse.json({
      total_evaluated: allSchemes.length,
      eligible_count: eligibleMatches.length,
      matches,
      profile_summary: body
    });
  } catch (error) {
    console.error('Eligibility evaluation error:', error);
    return NextResponse.json({ error: 'Failed to evaluate eligibility' }, { status: 500 });
  }
}
