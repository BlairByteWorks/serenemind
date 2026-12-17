import { MODALITIES, MOODS } from '@serenemind/shared/session';
import { extractIntakeContext } from '../clinical/intakeContext.js';

export function synthesizeLocalSummary({ messages = [], modality = 'reflective', mood = null }) {
  const intake = extractIntakeContext(messages, mood);
  const userTurns = messages.filter((m) => m.role === 'user');
  const modalityLabel = (MODALITIES[modality] || MODALITIES.reflective).label;
  const moodLabel = mood && MOODS[mood] ? MOODS[mood].label : 'Reflective check-in';

  const keyThemes =
    intake.themes.length > 0
      ? intake.themes.map((t) => t.label)
      : ['Personal reflection', 'Emotional clarity'];

  const helpfulReframes = [];
  if (intake.cognitivePatterns.some((p) => p.id === 'all_or_nothing')) {
    helpfulReframes.push('Noticing where extreme "always/never" language increases pressure, and making room for the middle ground.');
  }
  if (intake.cognitivePatterns.some((p) => p.id === 'should_rules')) {
    helpfulReframes.push('Softening rigid "I should" expectations into what is genuinely sustainable right now.');
  }
  if (intake.cognitivePatterns.some((p) => p.id === 'catastrophizing')) {
    helpfulReframes.push('Separating an anxious prediction about the future from what is actually happening in this moment.');
  }
  if (helpfulReframes.length === 0) {
    helpfulReframes.push(
      'Naming difficult emotions out loud reduces their quiet momentum and makes them easier to examine with care.',
      'Clarity rarely comes from forcing an instant answer; slowing down to notice one thread at a time is meaningful progress.'
    );
  }

  const gentleNextStep =
    intake.themes.some((t) => t.id === 'sleep')
      ? 'Before bed tonight, take two minutes to write down the one loudest thought on paper so your mind does not have to hold it overnight.'
      : intake.themes.some((t) => t.id === 'overwhelm' || t.id === 'work')
      ? 'Choose one single obligation to postpone or simplify today, and take three slow exhales before your next task.'
      : 'Give yourself five unhurried minutes today away from screens to check in with how your body feels.';

  return {
    headline: keyThemes.length > 1 ? `Exploring ${keyThemes[0].toLowerCase()} & ${keyThemes[1].toLowerCase()}` : `Session reflection on ${keyThemes[0].toLowerCase()}`,
    modality: modalityLabel,
    startingMood: moodLabel,
    turnCount: userTurns.length,
    keyThemes,
    helpfulReframes,
    gentleNextStep,
    closingNote:
      'You showed up for yourself with honesty today. Return to these notes whenever you want a calmer vantage point.',
    generatedAt: new Date().toISOString(),
  };
}

export async function summarizeSessionWithProvider({ provider, messages, modality, mood }) {
  if (!provider || typeof provider.complete !== 'function' || messages.length === 0) {
    return synthesizeLocalSummary({ messages, modality, mood });
  }

  try {
    const transcript = messages
      .slice(-20)
      .map((m) => `${m.role === 'user' ? 'Patient' : 'SereneMind'}: ${m.content}`)
      .join('\n');

    const raw = await provider.complete({
      systemPrompt: `You are summarizing a completed AI therapy reflection session for the patient's private journal.
Return ONLY valid JSON with these exact keys:
{
  "headline": "Short 4-8 word calm title",
  "keyThemes": ["2 to 4 concise themes"],
  "helpfulReframes": ["2 concise grounded perspectives from the session"],
  "gentleNextStep": "One small, realistic, compassionate next step",
  "closingNote": "One warm closing sentence"
}
Never include medical diagnoses or sensitive personally identifying details.`,
      messages: [{ role: 'user', content: transcript }],
      maxTokens: 450,
    });

    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Non-JSON summary output');
    const parsed = JSON.parse(jsonMatch[0]);
    const fallback = synthesizeLocalSummary({ messages, modality, mood });

    return {
      ...fallback,
      headline: typeof parsed.headline === 'string' && parsed.headline.trim() ? parsed.headline.trim() : fallback.headline,
      keyThemes: Array.isArray(parsed.keyThemes) && parsed.keyThemes.length > 0 ? parsed.keyThemes.slice(0, 4) : fallback.keyThemes,
      helpfulReframes:
        Array.isArray(parsed.helpfulReframes) && parsed.helpfulReframes.length > 0
          ? parsed.helpfulReframes.slice(0, 3)
          : fallback.helpfulReframes,
      gentleNextStep:
        typeof parsed.gentleNextStep === 'string' && parsed.gentleNextStep.trim()
          ? parsed.gentleNextStep.trim()
          : fallback.gentleNextStep,
      closingNote:
        typeof parsed.closingNote === 'string' && parsed.closingNote.trim()
          ? parsed.closingNote.trim()
          : fallback.closingNote,
    };
  } catch {
    return synthesizeLocalSummary({ messages, modality, mood });
  }
}
