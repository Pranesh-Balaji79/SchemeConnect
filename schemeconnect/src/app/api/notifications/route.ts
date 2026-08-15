import { NextResponse } from 'next/server';
import { getNotifications } from '@/lib/services/schemeService';

export async function GET() {
  const notifs = await getNotifications();
  return NextResponse.json(notifs);
}
