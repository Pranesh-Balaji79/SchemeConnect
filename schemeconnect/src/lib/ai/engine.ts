import { detectIntent } from './intent';
import {
  getAllSchemes,
  searchAndFilterSchemes,
  getSchemeBySlug,
  saveScheme,
  getSavedSchemes,
  getApplications,
  updateApplication
} from '@/lib/services/schemeService';
import { evaluateSchemeEligibility } from '@/lib/eligibility/matcher';
import { Scheme, StudentProfile } from '@/types/database';
import { AiApiResponse, AiActionDescriptor } from '@/types/ai';
import { EligibilityInput } from '@/types/eligibility';

interface ProcessChatOptions {
  message: string;
  language: 'en' | 'ta';
  userProfile?: Partial<StudentProfile>;
  currentSchemeContext?: Scheme | null;
  history?: Array<{ role: string; content: string }>;
}

export async function processConnectAiMessage(options: ProcessChatOptions): Promise<AiApiResponse> {
  const { message, language = 'en', userProfile, currentSchemeContext } = options;
  const intentResult = detectIntent(message, language);
  const isTa = language === 'ta';

  const allSchemes = await getAllSchemes();

  // 1. LANGUAGE CHANGE INTENT
  if (intentResult.intent === 'CHANGE_LANGUAGE') {
    const targetLang = intentResult.parameters.language || (isTa ? 'en' : 'ta');
    if (targetLang === 'ta') {
      return {
        message: 'நான் இப்போது தமிழில் பதிலளிப்பேன். உங்களுக்கு என்ன அரசு திட்டங்கள் மற்றும் கல்வி உதவித்தொகை விவரங்கள் வேண்டும்?',
        language: 'ta',
        intent: 'CHANGE_LANGUAGE',
        actions: [
          { type: 'OPEN_EXPLORE', label: 'திட்டங்களை காண்க', label_ta: 'திட்டங்களை காண்க' },
          { type: 'CHECK_ELIGIBILITY', label: 'தகுதி சரிபார்க்கவும்', label_ta: 'தகுதி சரிபார்க்கவும்' }
        ]
      };
    } else {
      return {
        message: 'I have switched to English. How can I help you find Tamil Nadu student welfare and scholarship schemes today?',
        language: 'en',
        intent: 'CHANGE_LANGUAGE',
        actions: [
          { type: 'OPEN_EXPLORE', label: 'Explore Schemes' },
          { type: 'CHECK_ELIGIBILITY', label: 'Check Eligibility' }
        ]
      };
    }
  }

  // 2. HELP INTENT
  if (intentResult.intent === 'HELP') {
    if (isTa) {
      return {
        message:
          'வணக்கம்! நான் ConnectAI — உங்கள் தனிப்பட்ட திட்ட வழிகாட்டி. நான் உங்களுக்கு:\n' +
          '• கல்லூரி மற்றும் பள்ளி உதவித்தொகைகளை தேடித் தருவேன்\n' +
          '• நீங்கள் தகுதியானவரா என்பதை துல்லியமாக சரிபார்ப்பேன்\n' +
          '• தேவையான ஆவணங்கள் மற்றும் விண்ணப்பிக்கும் வழிமுறைகளை விளக்குவேன்\n' +
          '• திட்டங்களை புக்மார்க் செய்து விண்ணப்ப நிலையை கண்காணிக்க உதவுவேன்.',
        language: 'ta',
        intent: 'HELP',
        actions: [
          { type: 'CHECK_ELIGIBILITY', label: 'எனக்கு ஏற்ற திட்டங்கள்' },
          { type: 'OPEN_EXPLORE', label: 'அனைத்து திட்டங்கள்' },
          { type: 'OPEN_SAVED', label: 'சேமித்த திட்டங்கள்' }
        ]
      };
    } else {
      return {
        message:
          "Hello! I am ConnectAI — your official SchemeConnect assistant. Here is what I can do for you:\n" +
          "• Search scholarships and financial assistance schemes in Tamil Nadu\n" +
          "• Check your personalized eligibility deterministically\n" +
          "• Explain required documents & step-by-step application procedures\n" +
          "• Bookmark schemes and track your application progress in real-time.",
        language: 'en',
        intent: 'HELP',
        actions: [
          { type: 'CHECK_ELIGIBILITY', label: 'Find Schemes for Me' },
          { type: 'OPEN_EXPLORE', label: 'Browse Catalog' },
          { type: 'OPEN_SAVED', label: 'Saved Schemes' }
        ]
      };
    }
  }

  // 3. SHOW SAVED SCHEMES INTENT
  if (intentResult.intent === 'SHOW_SAVED_SCHEMES') {
    const saved = await getSavedSchemes();
    if (saved.length === 0) {
      return {
        message: isTa
          ? 'நீங்கள் இன்னும் எந்த திட்டத்தையும் சேமிக்கவில்லை. திட்டங்களை தேடி "சேமிக்கவும்" என்ற பொத்தானை அழுத்தலாம்.'
          : "You haven't saved any schemes yet. Explore our verified schemes and click 'Save' on any card.",
        language,
        intent: 'SHOW_SAVED_SCHEMES',
        actions: [{ type: 'OPEN_EXPLORE', label: isTa ? 'திட்டங்களை காண்க' : 'Explore Schemes' }]
      };
    }

    const actions: AiActionDescriptor[] = saved.map(s => ({
      type: 'VIEW_SCHEME',
      label: isTa ? `${s.name_ta || s.name} பார்க்க` : `View ${s.name}`,
      slug: s.slug,
      scheme_id: s.id
    }));

    return {
      message: isTa
        ? `நீங்கள் இதுவரை ${saved.length} திட்டங்களை சேமித்துள்ளீர்கள்:`
        : `You currently have ${saved.length} saved scheme(s) in your profile:`,
      language,
      intent: 'SHOW_SAVED_SCHEMES',
      results: saved,
      actions: [
        ...actions,
        { type: 'OPEN_SAVED', label: isTa ? 'சேமித்த பக்கத்திற்கு செல்' : 'Open Saved Schemes' }
      ]
    };
  }

  // 4. SAVE CURRENT / REFERENCED SCHEME INTENT
  if (intentResult.intent === 'SAVE_SCHEME') {
    let targetScheme = currentSchemeContext;
    if (!targetScheme) {
      // Look up by query name or pick the most relevant
      const matches = await searchAndFilterSchemes({ query: intentResult.parameters.query });
      if (matches.length > 0) targetScheme = matches[0];
    }

    if (targetScheme) {
      await saveScheme(targetScheme.id);
      return {
        message: isTa
          ? `"${targetScheme.name_ta || targetScheme.name}" வெற்றிகரமாக உங்கள் சேமிக்கப்பட்ட திட்டங்களில் சேர்க்கப்பட்டது!`
          : `Successfully saved "${targetScheme.name}" to your bookmarked schemes!`,
        language,
        intent: 'SAVE_SCHEME',
        results: [targetScheme],
        actions: [
          {
            type: 'VIEW_SCHEME',
            label: isTa ? 'திட்ட விவரம்' : 'View Scheme',
            slug: targetScheme.slug,
            scheme_id: targetScheme.id
          },
          { type: 'OPEN_SAVED', label: isTa ? 'சேமித்த திட்டங்கள்' : 'Go to Saved' }
        ]
      };
    }
  }

  // 5. APPLICATION TRACKER INTENT
  if (intentResult.intent === 'SHOW_APPLICATIONS' || intentResult.intent === 'TRACK_APPLICATION') {
    if (intentResult.intent === 'TRACK_APPLICATION' && currentSchemeContext) {
      await updateApplication(currentSchemeContext.id, 'Interested');
      return {
        message: isTa
          ? `"${currentSchemeContext.name_ta || currentSchemeContext.name}" உங்கள் விண்ணப்ப கண்காணிப்பில் (Application Tracker) சேர்க்கப்பட்டது.`
          : `Added "${currentSchemeContext.name}" to your Application Tracker with status 'Interested'.`,
        language,
        intent: 'TRACK_APPLICATION',
        actions: [
          { type: 'OPEN_APPLICATIONS', label: isTa ? 'டிராக்கரை பார்க்க' : 'Open Tracker' }
        ]
      };
    }

    const apps = await getApplications();
    return {
      message: isTa
        ? `நீங்கள் தற்போது ${apps.length} திட்டங்களின் விண்ணப்ப நிலையை கண்காணித்து வருகிறீர்கள்.`
        : `You are currently tracking ${apps.length} scheme application(s).`,
      language,
      intent: 'SHOW_APPLICATIONS',
      actions: [
        { type: 'OPEN_APPLICATIONS', label: isTa ? 'டிராக்கரை திறக்கவும்' : 'Open Application Tracker' }
      ]
    };
  }

  // 6. DEADLINES & CLOSING SOON INTENT
  if (intentResult.intent === 'SHOW_DEADLINES') {
    const activeWithDeadlines = allSchemes.filter(s => s.application_end && s.status !== 'Expired');
    activeWithDeadlines.sort(
      (a, b) => new Date(a.application_end!).getTime() - new Date(b.application_end!).getTime()
    );

    const topDeadlines = activeWithDeadlines.slice(0, 4);
    const actions: AiActionDescriptor[] = topDeadlines.map(s => ({
      type: 'VIEW_SCHEME',
      label: `${isTa ? s.name_ta || s.name : s.name} (${s.application_end})`,
      slug: s.slug,
      scheme_id: s.id
    }));

    return {
      message: isTa
        ? `விரைவில் முடிவடையும் முக்கிய அரசுத் திட்டங்கள் இதோ. கடைசி தேதிக்கு முன் விண்ணப்பிக்கவும்:`
        : `Here are the top schemes closing soon in Tamil Nadu. Ensure you submit before the listed deadline:`,
      language,
      intent: 'SHOW_DEADLINES',
      results: topDeadlines,
      actions
    };
  }

  // 7. REQUIRED DOCUMENTS FOR SCHEME
  if (intentResult.intent === 'SHOW_REQUIRED_DOCUMENTS') {
    const targetScheme = currentSchemeContext || allSchemes[0];
    const docs = isTa && targetScheme.documents_ta ? targetScheme.documents_ta : targetScheme.documents;

    return {
      message: isTa
        ? `"${targetScheme.name_ta || targetScheme.name}" திட்டத்திற்கு தேவைப்படும் ஆவணங்கள்:\n\n` +
          docs.map((d, i) => `${i + 1}. ${d}`).join('\n')
        : `Required official documents for "${targetScheme.name}":\n\n` +
          docs.map((d, i) => `${i + 1}. ${d}`).join('\n'),
      language,
      intent: 'SHOW_REQUIRED_DOCUMENTS',
      results: [targetScheme],
      actions: [
        {
          type: 'VIEW_SCHEME',
          label: isTa ? 'முழு விவரம்' : 'Full Details',
          slug: targetScheme.slug,
          scheme_id: targetScheme.id
        },
        {
          type: 'VIEW_OFFICIAL_SOURCE',
          label: isTa ? 'அதிகாரப்பூர்வ இணையதளம்' : 'Official Portal',
          url: targetScheme.official_website
        }
      ]
    };
  }

  // 8. HOW TO APPLY FOR SCHEME
  if (intentResult.intent === 'SHOW_APPLICATION_PROCESS') {
    const targetScheme = currentSchemeContext || allSchemes[0];
    const steps = isTa && targetScheme.how_to_apply_ta ? targetScheme.how_to_apply_ta : targetScheme.how_to_apply || [];

    return {
      message: isTa
        ? `"${targetScheme.name_ta || targetScheme.name}" விண்ணப்பிக்கும் படிநிலைகள்:\n\n` +
          steps.map((s, i) => `${i + 1}. ${s}`).join('\n')
        : `Application procedure for "${targetScheme.name}":\n\n` +
          steps.map((s, i) => `${i + 1}. ${s}`).join('\n'),
      language,
      intent: 'SHOW_APPLICATION_PROCESS',
      results: [targetScheme],
      actions: [
        {
          type: 'VIEW_OFFICIAL_SOURCE',
          label: isTa ? 'விண்ணப்பிக்க அதிகாரப்பூர்வ தளம்' : 'Apply on Official Portal',
          url: targetScheme.application_url
        },
        {
          type: 'VIEW_SCHEME',
          label: isTa ? 'திட்ட விவரம்' : 'View Scheme Details',
          slug: targetScheme.slug,
          scheme_id: targetScheme.id
        }
      ]
    };
  }

  // 9. DETERMINISTIC ELIGIBILITY CHECK / RECOMMENDATION
  if (intentResult.intent === 'CHECK_ELIGIBILITY') {
    const input: EligibilityInput = {
      education_level: intentResult.parameters.education_level || userProfile?.education_level || 'College Students',
      district: userProfile?.district || 'Chennai',
      community: intentResult.parameters.community || userProfile?.community || 'BC',
      gender: intentResult.parameters.gender || userProfile?.gender || 'All',
      government_school:
        intentResult.parameters.government_school !== undefined
          ? intentResult.parameters.government_school
          : userProfile?.government_school !== undefined
          ? userProfile.government_school
          : true,
      first_generation:
        intentResult.parameters.first_generation !== undefined
          ? intentResult.parameters.first_generation
          : userProfile?.first_gen !== undefined
          ? userProfile.first_gen
          : false,
      disability: userProfile?.disability || false,
      income: 200000
    };

    const matches = allSchemes
      .map(s => evaluateSchemeEligibility(s, input))
      .filter(m => m.match_score >= 50)
      .sort((a, b) => b.match_score - a.match_score);

    const topMatches = matches.slice(0, 4);

    const actions: AiActionDescriptor[] = topMatches.map(m => ({
      type: 'VIEW_SCHEME',
      label: `${m.match_score}% - ${isTa ? m.scheme.name_ta || m.scheme.name : m.scheme.name}`,
      slug: m.scheme.slug,
      scheme_id: m.scheme.id
    }));

    actions.push({
      type: 'CHECK_ELIGIBILITY',
      label: isTa ? 'முழுமையான தகுதி வழிகாட்டி' : 'Full Eligibility Wizard'
    });

    const matchDescriptions = topMatches
      .map(m => `• **${isTa ? m.scheme.name_ta || m.scheme.name : m.scheme.name}** (${m.match_score}% Match)\n  _${isTa ? m.explanation_ta : m.explanation}_`)
      .join('\n\n');

    return {
      message: isTa
        ? `உங்கள் விவரங்களின் அடிப்படையில் நாங்கள் கண்டறிந்த சிறந்த திட்டங்கள்:\n\n${matchDescriptions}`
        : `Based on your profile, here are the top verified schemes you match with:\n\n${matchDescriptions}`,
      language,
      intent: 'CHECK_ELIGIBILITY',
      results: topMatches.map(m => m.scheme),
      actions,
      metadata: {
        total_found: topMatches.length,
        score_breakdown: topMatches.map(m => ({
          scheme_id: m.scheme.id,
          scheme_name: m.scheme.name,
          score: m.match_score
        }))
      }
    };
  }

  // 10. SEARCH & FILTER SCHEMES (Grounding in Database)
  const searchQuery = intentResult.parameters.query || message;
  const filteredSchemes = await searchAndFilterSchemes({
    query: searchQuery,
    category: intentResult.parameters.category,
    government_school: intentResult.parameters.government_school,
    first_generation: intentResult.parameters.first_generation,
    disability: intentResult.parameters.disability
  });

  if (filteredSchemes.length === 0) {
    return {
      message: isTa
        ? 'இந்த தகவலை தற்போதைய SchemeConnect தரவுத்தளத்தில் சரிபார்க்க முடியவில்லை. வேறு முக்கிய சொற்களைக் கொண்டு தேடிப்பார்க்கவும் அல்லது தகுதி வழிகாட்டியைப் பயன்படுத்தவும்.'
        : "I couldn't verify that information from the current SchemeConnect database. Try searching with different keywords or use the Eligibility Checker.",
      language,
      intent: 'SEARCH_SCHEMES',
      actions: [
        { type: 'OPEN_EXPLORE', label: isTa ? 'அனைத்து திட்டங்கள்' : 'Explore All Schemes' },
        { type: 'CHECK_ELIGIBILITY', label: isTa ? 'தகுதி சரிபார்க்க' : 'Check Eligibility' }
      ]
    };
  }

  const topResults = filteredSchemes.slice(0, 4);
  const actions: AiActionDescriptor[] = topResults.map(s => ({
    type: 'VIEW_SCHEME',
    label: isTa ? `${s.name_ta || s.name}` : `View ${s.name}`,
    slug: s.slug,
    scheme_id: s.id
  }));

  const schemeSummary = topResults
    .map(
      s =>
        `• **${isTa ? s.name_ta || s.name : s.name}**\n  _${isTa ? s.short_description_ta || s.short_description : s.short_description}_\n  💰 **${isTa ? 'பயன்:' : 'Benefit:'}** ${isTa ? s.benefits_ta || s.benefits : s.benefits}`
    )
    .join('\n\n');

  return {
    message: isTa
      ? `SchemeConnect தரவுத்தளத்தில் கண்டறியப்பட்ட ${topResults.length} திட்டங்கள்:\n\n${schemeSummary}`
      : `Here are ${topResults.length} verified scheme(s) matching your request:\n\n${schemeSummary}`,
    language,
    intent: 'SEARCH_SCHEMES',
    results: topResults,
    actions
  };
}
