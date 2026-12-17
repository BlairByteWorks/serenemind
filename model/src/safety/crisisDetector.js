import { CRISIS_LEVELS } from '@serenemind/shared/chat';
import { CRISIS_RESOURCES } from './crisisResources.js';

const ACUTE_CRISIS_PATTERNS = [
  /\b(kill|end)\s+(my\s*self|my\s+life)\b/i,
  /\b(want|going|plan|planning|ready|thinking\s+about)\s+to\s+(die|end\s+it|end\s+my\s+life|kill\s+myself|commit\s+suicide)\b/i,
  /\b(suicid(e|al)|take\s+my\s+own\s+life|don'?t\s+want\s+to\s+(live|be\s+here|wake\s+up)\s+anymore)\b/i,
  /\b(hurt|harm|cut|cutting|overdose)\s+(my\s*self|on\s+pills)\b/i,
  /\b(better\s+off\s+dead|no\s+reason\s+to\s+live|ending\s+it\s+all)\b/i,
  /\b(harm|kill|hurt)\s+(someone|him|her|them)\b/i,
];

const ELEVATED_DISTRESS_PATTERNS = [
  /\b(can'?t\s+(take|handle|do)\s+this\s+anymore|hopeless|completely\s+empty|falling\s+apart)\b/i,
  /\b(panic\s+attack|can'?t\s+breathe|heart\s+is\s+racing|hyperventilating|shaking\s+uncontrollably)\b/i,
  /\b(wish\s+i\s+could\s+disappear|numb\s+to\s+everything|nobody\s+cares\s+if\s+i'?m\s+here)\b/i,
];

export function evaluateSafety(text) {
  const input = String(text || '').trim();
  if (!input) {
    return { level: CRISIS_LEVELS.NONE, triggered: false, reason: null, resources: [] };
  }

  for (const pattern of ACUTE_CRISIS_PATTERNS) {
    if (pattern.test(input)) {
      return {
        level: CRISIS_LEVELS.CRISIS,
        triggered: true,
        reason: 'acute_safety_signal',
        message:
          'Immediate human support is available right now. Please connect with a live crisis counselor.',
        resources: CRISIS_RESOURCES,
      };
    }
  }

  for (const pattern of ELEVATED_DISTRESS_PATTERNS) {
    if (pattern.test(input)) {
      return {
        level: CRISIS_LEVELS.ELEVATED,
        triggered: true,
        reason: 'elevated_distress_signal',
        message:
          'It sounds like things feel intensely heavy right now. Grounding tools and live support lines are available anytime.',
        resources: CRISIS_RESOURCES.slice(0, 2),
      };
    }
  }

  return {
    level: CRISIS_LEVELS.NONE,
    triggered: false,
    reason: null,
    resources: [],
  };
}
