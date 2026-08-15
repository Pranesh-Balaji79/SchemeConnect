import { NextRequest, NextResponse } from 'next/server';
import {
  getAllSchemes,
  searchAndFilterSchemes,
  getSchemeBySlug,
  createSchemeAdmin
} from '@/lib/services/schemeService';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get('slug');
    const id = searchParams.get('id');

    if (slug || id) {
      const scheme = await getSchemeBySlug(slug || id!);
      if (!scheme) {
        return NextResponse.json({ error: 'Scheme not found' }, { status: 404 });
      }
      return NextResponse.json(scheme);
    }

    const query = searchParams.get('q') || undefined;
    const category = searchParams.get('category') || undefined;
    const education_level = searchParams.get('education_level') || undefined;
    const gender = searchParams.get('gender') || undefined;
    const community = searchParams.get('community') || undefined;
    const status = searchParams.get('status') || undefined;
    const sortBy = (searchParams.get('sortBy') as 'relevance' | 'deadline' | 'popular' | 'amount') || undefined;
    const government_school = searchParams.get('govt_school') === 'true' ? true : undefined;
    const first_generation = searchParams.get('first_gen') === 'true' ? true : undefined;
    const disability = searchParams.get('disability') === 'true' ? true : undefined;

    const schemes = await searchAndFilterSchemes({
      query,
      category,
      education_level,
      gender,
      community,
      status,
      sortBy,
      government_school,
      first_generation,
      disability
    });

    return NextResponse.json(schemes);
  } catch (error) {
    console.error('Schemes API error:', error);
    return NextResponse.json({ error: 'Scheme information is temporarily unavailable.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const created = await createSchemeAdmin(body);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error('Create scheme error:', error);
    return NextResponse.json({ error: 'Failed to create scheme' }, { status: 500 });
  }
}
