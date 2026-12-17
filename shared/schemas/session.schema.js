export const MODALITIES = Object.freeze({
  reflective: {
    id: 'reflective',
    label: 'Reflective Listening',
    shortLabel: 'Reflective',
    description: 'Warm, person-centered dialogue that mirrors emotions and clarifies what matters most.',
    bestFor: 'Unpacking tangled feelings without pressure',
  },
  cbt: {
    id: 'cbt',
    label: 'Cognitive Reframing (CBT)',
    shortLabel: 'CBT',
    description: 'Gentle exploration of automatic thought patterns, evidence testing, and balanced perspectives.',
    bestFor: 'Spiraling thoughts, worry, and self-criticism',
  },
  act: {
    id: 'act',
    label: 'Values & Acceptance (ACT)',
    shortLabel: 'ACT',
    description: 'Making room for difficult emotions while taking small, grounded steps toward your values.',
    bestFor: 'Feeling stuck, grief, or difficult transitions',
  },
  grounding: {
    id: 'grounding',
    label: 'Somatic & Grounding',
    shortLabel: 'Grounding',
    description: 'Present-moment nervous system regulation, breath pacing, and sensory steadying.',
    bestFor: 'Acute overwhelm, racing thoughts, or panic',
  },
});

export const MODALITY_LIST = Object.freeze(Object.values(MODALITIES));

export const MOODS = Object.freeze({
  overwhelmed: {
    id: 'overwhelmed',
    label: 'Overwhelmed',
    intensity: 'high',
    promptHint: 'Keep pacing unhurried, reduce cognitive load, and offer steadying structure.',
  },
  anxious: {
    id: 'anxious',
    label: 'Anxious',
    intensity: 'high',
    promptHint: 'Ground in the present moment before exploring worries; avoid adding uncertainty.',
  },
  low: {
    id: 'low',
    label: 'Heavy / Low',
    intensity: 'medium',
    promptHint: 'Lead with quiet warmth and validation rather than premature optimism.',
  },
  drained: {
    id: 'drained',
    label: 'Exhausted',
    intensity: 'medium',
    promptHint: 'Keep language concise and gentle; honor fatigue without demanding heavy effort.',
  },
  uncertain: {
    id: 'uncertain',
    label: 'Tangled / Unsure',
    intensity: 'medium',
    promptHint: 'Help sort one thread at a time with clear reflective summarizing.',
  },
  calm: {
    id: 'calm',
    label: 'Steady / Reflective',
    intensity: 'low',
    promptHint: 'Support deeper insight, pattern recognition, and intentional growth.',
  },
});

export const MOOD_LIST = Object.freeze(Object.values(MOODS));

export function normalizeModality(value) {
  if (typeof value === 'string' && Object.prototype.hasOwnProperty.call(MODALITIES, value)) {
    return value;
  }
  return 'reflective';
}

export function normalizeMood(value) {
  if (typeof value === 'string' && Object.prototype.hasOwnProperty.call(MOODS, value)) {
    return value;
  }
  return null;
}

export function createMessage({ id, role, content, createdAt, meta = null }) {
  return {
    id: id || `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    role: role === 'assistant' ? 'assistant' : 'user',
    content: String(content || ''),
    createdAt: createdAt || new Date().toISOString(),
    meta,
  };
}
