import { MODALITIES, MOODS } from '@serenemind/shared/session';
import { CLINICAL_BOUNDARY_RULES } from '../safety/responseGuard.js';
import { getModalityPrompt } from './modalities.js';
import { QUESTIONING_POLICY } from './questioningPolicy.js';

export function buildSystemPrompt({ modality = 'reflective', mood = null, intakeContext = null, rollingSummary = null }) {
  const modalityMeta = MODALITIES[modality] || MODALITIES.reflective;
  const moodMeta = mood ? MOODS[mood] : null;

  const contextLines = [];
  if (moodMeta) {
    contextLines.push(`- Patient check-in mood: ${moodMeta.label}. Guidance: ${moodMeta.promptHint}`);
  }
  if (intakeContext) {
    contextLines.push(`- Session phase: ${intakeContext.phase} (patient turn ${intakeContext.turnCount}).`);
    if (intakeContext.themes.length > 0) {
      contextLines.push(`- Active themes observed: ${intakeContext.themes.map((t) => t.label).join(', ')}.`);
    }
    if (intakeContext.cognitivePatterns.length > 0) {
      contextLines.push(
        `- Possible cognitive patterns to explore gently (never label harshly): ${intakeContext.cognitivePatterns.map((p) => p.label).join(', ')}.`
      );
    }
  }
  if (rollingSummary) {
    contextLines.push(`- Earlier session context summary: ${rollingSummary}`);
  }

  return [
    `You are SereneMind, a calm, perceptive, evidence-based AI therapeutic companion.`,
    `Your voice is warm, grounded, unhurried, and human — never clinical-cold, never sycophantic, and never generic.`,
    `Current approach: ${modalityMeta.label}.`,
    '',
    getModalityPrompt(modality),
    '',
    QUESTIONING_POLICY,
    '',
    CLINICAL_BOUNDARY_RULES,
    contextLines.length > 0 ? `\nCurrent Session Context:\n${contextLines.join('\n')}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}
