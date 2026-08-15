import { NextRequest, NextResponse } from 'next/server';
import { getApplications, updateApplication } from '@/lib/services/schemeService';

export async function GET() {
  const apps = await getApplications();
  return NextResponse.json(apps);
}

export async function POST(req: NextRequest) {
  try {
    const { schemeId, status, notes } = await req.json();
    if (!schemeId || !status) {
      return NextResponse.json({ error: 'schemeId and status are required' }, { status: 400 });
    }
    const updated = await updateApplication(schemeId, status, notes || '');
    return NextResponse.json(updated);
  } catch (error) {
    console.error('Update application error:', error);
    return NextResponse.json({ error: 'Failed to update application' }, { status: 500 });
  }
}
