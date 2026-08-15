import { AiIntent, AiIntentType } from '@/types/ai';

/**
 * Natural language intent parser for SchemeConnect.
 * Understands Tamil (தமிழ்), English, and mixed Tanglish/natural language phrases.
 */
export function detectIntent(rawText: string, activeLanguage: 'en' | 'ta' = 'en'): AiIntent {
  const text = rawText.trim().toLowerCase();

  // 1. Language Change Intents
  if (
    text.includes('change language') ||
    text.includes('switch to tamil') ||
    text.includes('தமிழில் பேசு') ||
    text.includes('தமிழ் மொழி') ||
    text.includes('in tamil')
  ) {
    return {
      intent: 'CHANGE_LANGUAGE',
      confidence: 0.95,
      parameters: { language: 'ta' }
    };
  }
  if (text.includes('switch to english') || text.includes('in english') || text.includes('ஆங்கிலம்')) {
    return {
      intent: 'CHANGE_LANGUAGE',
      confidence: 0.95,
      parameters: { language: 'en' }
    };
  }

  // 2. Saved Schemes Intents
  if (
    text.includes('show saved') ||
    text.includes('my saved') ||
    text.includes('bookmarked') ||
    text.includes('சேமித்த திட்டங்கள்') ||
    text.includes('நான் சேமித்தவை') ||
    text.includes('சேமித்தவை காட்டு') ||
    text.includes('view saved')
  ) {
    return {
      intent: 'SHOW_SAVED_SCHEMES',
      confidence: 0.95,
      parameters: {}
    };
  }

  if (
    text.startsWith('save') ||
    text.includes('save this') ||
    text.includes('bookmark this') ||
    text.includes('சேமிக்கவும்') ||
    text.includes('இதை சேமி') ||
    text.includes('save pan')
  ) {
    return {
      intent: 'SAVE_SCHEME',
      confidence: 0.9,
      parameters: { query: text }
    };
  }

  // 3. Application Tracker Intents
  if (
    text.includes('track application') ||
    text.includes('my applications') ||
    text.includes('application status') ||
    text.includes('விண்ணப்ப நிலை') ||
    text.includes('நான் விண்ணப்பித்தவை') ||
    text.includes('track pan') ||
    text.includes('applied schemes')
  ) {
    return {
      intent: 'SHOW_APPLICATIONS',
      confidence: 0.92,
      parameters: {}
    };
  }

  if (
    text.includes('track this') ||
    text.includes('add to tracker') ||
    text.includes('விண்ணப்பிக்க திட்டமிடுகிறேன்') ||
    text.includes('டிராக் செய்')
  ) {
    return {
      intent: 'TRACK_APPLICATION',
      confidence: 0.9,
      parameters: { query: text }
    };
  }

  // 4. Deadlines & Closing Soon Intents
  if (
    text.includes('deadline') ||
    text.includes('closing soon') ||
    text.includes('expiring soon') ||
    text.includes('last date') ||
    text.includes('முடிவடையும் திட்டங்கள்') ||
    text.includes('கடைசி தேதி') ||
    text.includes('முடிகிறது') ||
    text.includes('closing this month')
  ) {
    return {
      intent: 'SHOW_DEADLINES',
      confidence: 0.95,
      parameters: {}
    };
  }

  // 5. Required Documents Intents
  if (
    text.includes('document') ||
    text.includes('what documents') ||
    text.includes('papers needed') ||
    text.includes('சான்றிதழ்') ||
    text.includes('ஆவணங்கள்') ||
    text.includes('என்ன ஆவணங்கள் தேவை') ||
    text.includes('certificate required')
  ) {
    return {
      intent: 'SHOW_REQUIRED_DOCUMENTS',
      confidence: 0.92,
      parameters: { query: text }
    };
  }

  // 6. How to Apply / Procedure Intents
  if (
    text.includes('how to apply') ||
    text.includes('application process') ||
    text.includes('procedure') ||
    text.includes('steps to apply') ||
    text.includes('எப்படி விண்ணப்பிப்பது') ||
    text.includes('விண்ணப்பிக்கும் முறை') ||
    text.includes('விண்ணப்பிக்க வழிமுறை')
  ) {
    return {
      intent: 'SHOW_APPLICATION_PROCESS',
      confidence: 0.92,
      parameters: { query: text }
    };
  }

  // 7. Eligibility Check & Recommendation Intents
  if (
    text.includes('am i eligible') ||
    text.includes('check eligibility') ||
    text.includes('eligible for me') ||
    text.includes('find schemes for me') ||
    text.includes('schemes for me') ||
    text.includes('recommend') ||
    text.includes('தகுதியானவனா') ||
    text.includes('எனக்கு என்ன திட்டம்') ||
    text.includes('எனக்கு ஏற்ற திட்டங்கள்') ||
    text.includes('நான் தகுதியானவரா') ||
    text.includes('எனக்கு scholarship கிடைக்குமா') ||
    text.includes('உதவித்தொகை கிடைக்குமா')
  ) {
    // Extract parameters from context if present
    const isGovtSchool =
      text.includes('govt school') ||
      text.includes('government school') ||
      text.includes('அரசு பள்ளி');
    const isFirstGen =
      text.includes('first graduate') ||
      text.includes('first generation') ||
      text.includes('முதல் பட்டதாரி');
    const isCollege =
      text.includes('college') ||
      text.includes('engineering') ||
      text.includes('b.tech') ||
      text.includes('degree') ||
      text.includes('கல்லூரி') ||
      text.includes('ug');
    const isGirl =
      text.includes('girl') ||
      text.includes('female') ||
      text.includes('பெண்') ||
      text.includes('மாணவி');

    return {
      intent: 'CHECK_ELIGIBILITY',
      confidence: 0.93,
      parameters: {
        government_school: isGovtSchool ? true : undefined,
        first_generation: isFirstGen ? true : undefined,
        education_level: isCollege ? 'College Students' : undefined,
        gender: isGirl ? 'Female' : undefined,
        query: text
      }
    };
  }

  // 8. Specific Category Filtering (e.g. Government school, First Generation, Girl Students)
  if (
    text.includes('government school') ||
    text.includes('govt school') ||
    text.includes('அரசுப் பள்ளி மாணவர்கள்') ||
    text.includes('அரசு பள்ளி')
  ) {
    return {
      intent: 'FILTER_SCHEMES',
      confidence: 0.94,
      parameters: { government_school: true, category: 'Government School Students' }
    };
  }

  if (
    text.includes('first generation') ||
    text.includes('first graduate') ||
    text.includes('முதல் தலைமுறை')
  ) {
    return {
      intent: 'FILTER_SCHEMES',
      confidence: 0.94,
      parameters: { first_generation: true, category: 'First-Generation' }
    };
  }

  if (
    text.includes('disability') ||
    text.includes('differently abled') ||
    text.includes('மாற்றுத்திறனாளி') ||
    text.includes('udid')
  ) {
    return {
      intent: 'FILTER_SCHEMES',
      confidence: 0.94,
      parameters: { disability: true, category: 'Disability Support' }
    };
  }

  if (
    text.includes('hostel') ||
    text.includes('free room') ||
    text.includes('விடுதி') ||
    text.includes('இலவச விடுதி')
  ) {
    return {
      intent: 'FILTER_SCHEMES',
      confidence: 0.94,
      parameters: { category: 'Hostel Support' }
    };
  }

  // 9. Help Intents
  if (
    text === 'help' ||
    text.includes('what can you do') ||
    text.includes('உதவி') ||
    text.includes('options') ||
    text.includes('guide me')
  ) {
    return {
      intent: 'HELP',
      confidence: 0.95,
      parameters: {}
    };
  }

  // 10. General Scheme Search (Default with extracted keywords)
  return {
    intent: 'SEARCH_SCHEMES',
    confidence: 0.85,
    parameters: { query: rawText }
  };
}
