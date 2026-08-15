import { Scheme } from '@/types/database';
import { EligibilityInput, CriteriaMatchResult, SchemeMatchResult } from '@/types/eligibility';

/**
 * Deterministic criteria evaluation engine for a single scheme against user inputs.
 * Does NOT guess or hallucinate. Evaluates exact structured conditions.
 */
export function evaluateSchemeEligibility(scheme: Scheme, input: EligibilityInput): SchemeMatchResult {
  const criteriaBreakdown: CriteriaMatchResult[] = [];
  const matchedCriteria: string[] = [];
  const unmatchedCriteria: string[] = [];
  const missingInformation: string[] = [];

  let totalWeight = 0;
  let earnedWeight = 0;

  // 1. Education Level Check
  if (scheme.education_level && scheme.education_level.length > 0) {
    totalWeight += 25;
    if (!input.education_level) {
      missingInformation.push('education_level');
      criteriaBreakdown.push({
        criterion: 'education_level',
        label: 'Education Level',
        label_ta: 'கல்வி நிலை',
        status: 'missing',
        reason: 'Education level not provided.',
        reason_ta: 'கல்வி நிலை விவரம் வழங்கப்படவில்லை.'
      });
    } else {
      const matchFound = scheme.education_level.some(lvl => {
        const lowerLvl = lvl.toLowerCase();
        const inputLvl = input.education_level!.toLowerCase();
        return (
          lowerLvl.includes(inputLvl) ||
          inputLvl.includes(lowerLvl) ||
          (inputLvl.includes('ug') && lowerLvl.includes('college')) ||
          (inputLvl.includes('diploma') && lowerLvl.includes('diploma')) ||
          (inputLvl.includes('11-12') && lowerLvl.includes('school'))
        );
      });

      if (matchFound) {
        earnedWeight += 25;
        matchedCriteria.push('education_level');
        criteriaBreakdown.push({
          criterion: 'education_level',
          label: 'Education Level',
          label_ta: 'கல்வி நிலை',
          status: 'matched',
          reason: `Matches required education levels: ${scheme.education_level.join(', ')}`,
          reason_ta: `தேவையான கல்வி நிலைகளுடன் பொருந்துகிறது: ${scheme.education_level.join(', ')}`
        });
      } else {
        unmatchedCriteria.push('education_level');
        criteriaBreakdown.push({
          criterion: 'education_level',
          label: 'Education Level',
          label_ta: 'கல்வி நிலை',
          status: 'unmatched',
          reason: `Requires ${scheme.education_level.join(', ')}, but your profile shows ${input.education_level}`,
          reason_ta: `${scheme.education_level.join(', ')} தேவை, ஆனால் உங்கள் சுயவிவரத்தில் ${input.education_level} உள்ளது`
        });
      }
    }
  }

  // 2. Gender Check
  if (scheme.gender && scheme.gender !== 'All') {
    totalWeight += 20;
    if (!input.gender) {
      missingInformation.push('gender');
      criteriaBreakdown.push({
        criterion: 'gender',
        label: 'Gender Eligibility',
        label_ta: 'பாலினத் தகுதி',
        status: 'missing',
        reason: 'Gender not specified.',
        reason_ta: 'பாலினம் குறிப்பிடப்படவில்லை.'
      });
    } else if (input.gender.toLowerCase() === scheme.gender.toLowerCase() || input.gender === 'All') {
      earnedWeight += 20;
      matchedCriteria.push('gender');
      criteriaBreakdown.push({
        criterion: 'gender',
        label: 'Gender Eligibility',
        label_ta: 'பாலினத் தகுதி',
        status: 'matched',
        reason: `Exclusively for ${scheme.gender} candidates.`,
        reason_ta: `${scheme.gender} மாணவர்களுக்கு பிரத்யேகமானது.`
      });
    } else {
      unmatchedCriteria.push('gender');
      criteriaBreakdown.push({
        criterion: 'gender',
        label: 'Gender Eligibility',
        label_ta: 'பாலினத் தகுதி',
        status: 'unmatched',
        reason: `Scheme is exclusively for ${scheme.gender} candidates.`,
        reason_ta: `இத்திட்டம் ${scheme.gender} மாணவர்களுக்கு மட்டுமே பொருந்தும்.`
      });
    }
  }

  // 3. Government School Background Check
  if (scheme.government_school_required) {
    totalWeight += 20;
    if (input.government_school === undefined || input.government_school === null) {
      missingInformation.push('government_school');
      criteriaBreakdown.push({
        criterion: 'government_school',
        label: 'Government School Background (6th-12th)',
        label_ta: 'அரசுப் பள்ளிப் படிப்பு (6-12)',
        status: 'missing',
        reason: 'Government school background information needed.',
        reason_ta: 'அரசுப் பள்ளி விவரம் தேவை.'
      });
    } else if (input.government_school === true) {
      earnedWeight += 20;
      matchedCriteria.push('government_school');
      criteriaBreakdown.push({
        criterion: 'government_school',
        label: 'Government School Background (6th-12th)',
        label_ta: 'அரசுப் பள்ளிப் படிப்பு (6-12)',
        status: 'matched',
        reason: 'Satisfies the 6th to 12th Govt school study requirement.',
        reason_ta: '6 முதல் 12 ஆம் வகுப்பு வரை அரசு பள்ளி படித்த தகுதி பூர்த்தியானது.'
      });
    } else {
      unmatchedCriteria.push('government_school');
      criteriaBreakdown.push({
        criterion: 'government_school',
        label: 'Government School Background',
        label_ta: 'அரசுப் பள்ளிப் படிப்பு',
        status: 'unmatched',
        reason: 'Requires continuous study in Govt schools from classes 6 to 12.',
        reason_ta: '6 முதல் 12 ஆம் வகுப்பு வரை அரசு பள்ளியில் படித்திருக்க வேண்டும்.'
      });
    }
  }

  // 4. Community / Caste Category Check
  if (scheme.community && scheme.community.length > 0 && !scheme.community.includes('All')) {
    totalWeight += 15;
    if (!input.community) {
      missingInformation.push('community');
      criteriaBreakdown.push({
        criterion: 'community',
        label: 'Community Category',
        label_ta: 'ஜாதிப் பிரிவு',
        status: 'missing',
        reason: 'Community details required to confirm eligibility.',
        reason_ta: 'சமூகப் பிரிவு விவரங்கள் தேவை.'
      });
    } else {
      const commMatched = scheme.community.includes(input.community.toUpperCase());
      if (commMatched) {
        earnedWeight += 15;
        matchedCriteria.push('community');
        criteriaBreakdown.push({
          criterion: 'community',
          label: 'Community Category',
          label_ta: 'ஜாதிப் பிரிவு',
          status: 'matched',
          reason: `Community (${input.community}) is eligible under scheme guidelines.`,
          reason_ta: `உங்கள் பிரிவு (${input.community}) இத்திட்டத்தின் வழிகாட்டுதலுக்கு பொருந்துகிறது.`
        });
      } else {
        unmatchedCriteria.push('community');
        criteriaBreakdown.push({
          criterion: 'community',
          label: 'Community Category',
          label_ta: 'ஜாதிப் பிரிவு',
          status: 'unmatched',
          reason: `Scheme is limited to ${scheme.community.join(', ')} categories.`,
          reason_ta: `இத்திட்டம் ${scheme.community.join(', ')} பிரிவுகளுக்கு மட்டுமே உரியது.`
        });
      }
    }
  }

  // 5. Family Income Limit Check
  if (scheme.income_limit !== null && scheme.income_limit !== undefined) {
    totalWeight += 15;
    let studentAnnualIncome = input.income;
    
    // Parse from range if number not directly supplied
    if (studentAnnualIncome === undefined && input.income_range) {
      if (input.income_range.includes('< 1')) studentAnnualIncome = 90000;
      else if (input.income_range.includes('1 - 2.5')) studentAnnualIncome = 200000;
      else if (input.income_range.includes('2.5 - 5')) studentAnnualIncome = 400000;
      else if (input.income_range.includes('5 - 8')) studentAnnualIncome = 650000;
      else if (input.income_range.includes('> 8')) studentAnnualIncome = 900000;
    }

    if (studentAnnualIncome === undefined) {
      missingInformation.push('income');
      criteriaBreakdown.push({
        criterion: 'income',
        label: 'Family Income Limit',
        label_ta: 'குடும்ப வருமான வரம்பு',
        status: 'missing',
        reason: `Maximum annual income limit is ₹${scheme.income_limit.toLocaleString('en-IN')}. Please provide income.`,
        reason_ta: `அதிகபட்ச வருமான வரம்பு ரூ.${scheme.income_limit.toLocaleString('en-IN')}. வருமான விவரம் தரவும்.`
      });
    } else if (studentAnnualIncome <= scheme.income_limit) {
      earnedWeight += 15;
      matchedCriteria.push('income');
      criteriaBreakdown.push({
        criterion: 'income',
        label: 'Family Income Limit',
        label_ta: 'குடும்ப வருமான வரம்பு',
        status: 'matched',
        reason: `Family income (₹${studentAnnualIncome.toLocaleString('en-IN')}) is within limit of ₹${scheme.income_limit.toLocaleString('en-IN')}.`,
        reason_ta: `வருமானம் (ரூ.${studentAnnualIncome.toLocaleString('en-IN')}) உச்சவரம்புக்குள் (ரூ.${scheme.income_limit.toLocaleString('en-IN')}) உள்ளது.`
      });
    } else {
      unmatchedCriteria.push('income');
      criteriaBreakdown.push({
        criterion: 'income',
        label: 'Family Income Limit',
        label_ta: 'குடும்ப வருமான வரம்பு',
        status: 'unmatched',
        reason: `Annual income exceeds scheme limit of ₹${scheme.income_limit.toLocaleString('en-IN')}.`,
        reason_ta: `வருமானம் நிர்ணயிக்கப்பட்ட உச்சவரம்பை விட (ரூ.${scheme.income_limit.toLocaleString('en-IN')}) அதிகமாக உள்ளது.`
      });
    }
  }

  // 6. First Generation Graduate Check
  if (scheme.first_generation_required) {
    totalWeight += 15;
    if (input.first_generation === undefined || input.first_generation === null) {
      missingInformation.push('first_generation');
      criteriaBreakdown.push({
        criterion: 'first_generation',
        label: 'First Generation Graduate Status',
        label_ta: 'முதல் தலைமுறை பட்டதாரி நிலை',
        status: 'missing',
        reason: 'First generation status needs to be confirmed.',
        reason_ta: 'முதல் தலைமுறை பட்டதாரி விவரம் தேவை.'
      });
    } else if (input.first_generation === true) {
      earnedWeight += 15;
      matchedCriteria.push('first_generation');
      criteriaBreakdown.push({
        criterion: 'first_generation',
        label: 'First Generation Graduate Status',
        label_ta: 'முதல் தலைமுறை பட்டதாரி நிலை',
        status: 'matched',
        reason: 'First generation graduate criterion satisfied.',
        reason_ta: 'முதல் தலைமுறை பட்டதாரி தகுதி உறுதி செய்யப்பட்டது.'
      });
    } else {
      unmatchedCriteria.push('first_generation');
      criteriaBreakdown.push({
        criterion: 'first_generation',
        label: 'First Generation Graduate Status',
        label_ta: 'முதல் தலைமுறை பட்டதாரி நிலை',
        status: 'unmatched',
        reason: 'Exclusively available for verified first-generation graduate applicants.',
        reason_ta: 'முதல் தலைமுறை பட்டதாரி சான்றிதழ் பெற்ற மாணவர்களுக்கு மட்டுமே உரியது.'
      });
    }
  }

  // 7. Disability Requirement Check
  if (scheme.disability_requirement) {
    totalWeight += 15;
    if (input.disability === undefined || input.disability === null) {
      missingInformation.push('disability');
      criteriaBreakdown.push({
        criterion: 'disability',
        label: 'Disability Benchmark',
        label_ta: 'மாற்றுத்திறன் சான்றிதழ்',
        status: 'missing',
        reason: 'Disability qualification details required.',
        reason_ta: 'மாற்றுத்திறன் விவரம் தேவை.'
      });
    } else if (input.disability === true) {
      earnedWeight += 15;
      matchedCriteria.push('disability');
      criteriaBreakdown.push({
        criterion: 'disability',
        label: 'Disability Benchmark',
        label_ta: 'மாற்றுத்திறன் சான்றிதழ்',
        status: 'matched',
        reason: 'Benchmark disability status verified.',
        reason_ta: 'மாற்றுத்திறன் தகுதி பூர்த்தியானது.'
      });
    } else {
      unmatchedCriteria.push('disability');
      criteriaBreakdown.push({
        criterion: 'disability',
        label: 'Disability Benchmark',
        label_ta: 'மாற்றுத்திறன் சான்றிதழ்',
        status: 'unmatched',
        reason: 'Requires minimum 40% benchmark disability.',
        reason_ta: 'குறைந்தது 40% மாற்றுத்திறன் கொண்டிருக்க வேண்டும்.'
      });
    }
  }

  // Calculate normalized match percentage
  const matchScore = totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 100;

  // Determine overall status
  let status: 'Highly Eligible' | 'Moderately Eligible' | 'Not Eligible' | 'More Info Needed';
  if (unmatchedCriteria.length > 0) {
    status = 'Not Eligible';
  } else if (missingInformation.length > 0 && matchScore < 70) {
    status = 'More Info Needed';
  } else if (matchScore >= 80) {
    status = 'Highly Eligible';
  } else {
    status = 'Moderately Eligible';
  }

  // Generate transparent explanations
  let explanation = '';
  let explanation_ta = '';

  if (status === 'Highly Eligible') {
    explanation = `Based on your profile, you meet key criteria including: ${matchedCriteria.join(', ')}.`;
    explanation_ta = `உங்கள் சுயவிவரத்தின்படி: ${matchedCriteria.join(', ')} உள்ளிட்ட முக்கிய தகுதிகளை நீங்கள் நிறைவு செய்கிறீர்கள்.`;
  } else if (status === 'Not Eligible') {
    explanation = `Criteria not met: ${unmatchedCriteria.join(', ')}.`;
    explanation_ta = `பொருந்தாத நிபந்தனைகள்: ${unmatchedCriteria.join(', ')}.`;
  } else {
    explanation = `To confirm eligibility, additional details required for: ${missingInformation.join(', ')}.`;
    explanation_ta = `தகுதியை முழுமையாக உறுதி செய்ய: ${missingInformation.join(', ')} விவரங்கள் தேவை.`;
  }

  return {
    scheme,
    match_score: matchScore,
    status,
    matched_criteria: matchedCriteria,
    unmatched_criteria: unmatchedCriteria,
    missing_information: missingInformation,
    detailed_breakdown: criteriaBreakdown,
    explanation,
    explanation_ta
  };
}

/**
 * Evaluates multiple schemes and returns ranked matches sorted by score.
 */
export function rankSchemesByEligibility(
  schemes: Scheme[],
  input: EligibilityInput
): SchemeMatchResult[] {
  return schemes
    .map(scheme => evaluateSchemeEligibility(scheme, input))
    .sort((a, b) => b.match_score - a.match_score);
}
