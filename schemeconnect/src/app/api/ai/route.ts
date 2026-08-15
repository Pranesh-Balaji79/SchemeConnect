import { NextRequest, NextResponse } from 'next/server';
import { processConnectAiMessage } from '@/lib/ai/engine';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, language = 'en', userProfile, currentSchemeContext, history } = body;

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const aiResponse = await processConnectAiMessage({
      message,
      language: language === 'ta' ? 'ta' : 'en',
      userProfile,
      currentSchemeContext,
      history
    });

    return NextResponse.json(aiResponse);
  } catch (error) {
    console.error('ConnectAI API error:', error);
    return NextResponse.json(
      {
        message:
          'ConnectAI is temporarily unavailable. You can still explore schemes manually.',
        language: 'en',
        intent: 'HELP',
        actions: [
          { type: 'OPEN_EXPLORE', label: 'Explore Schemes' },
          { type: 'CHECK_ELIGIBILITY', label: 'Check Eligibility' }
        ]
      },
      { status: 200 } // Graceful fallback
    );
  }
}
