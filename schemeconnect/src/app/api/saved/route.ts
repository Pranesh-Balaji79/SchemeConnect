import { NextRequest, NextResponse } from 'next/server';
import { getSavedSchemes, saveScheme, removeSavedScheme, isSchemeSaved } from '@/lib/services/schemeService';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const checkId = searchParams.get('checkId');

  if (checkId) {
    const saved = await isSchemeSaved(checkId);
    return NextResponse.json({ isSaved: saved });
  }

  const list = await getSavedSchemes();
  return NextResponse.json(list);
}

export async function POST(req: NextRequest) {
  const { schemeId, action } = await req.json();

  if (!schemeId) {
    return NextResponse.json({ error: 'Scheme ID is required' }, { status: 400 });
  }

  if (action === 'remove') {
    await removeSavedScheme(schemeId);
    return NextResponse.json({ success: true, saved: false });
  } else {
    await saveScheme(schemeId);
    return NextResponse.json({ success: true, saved: true });
  }
}
