import { CRISIS_LEVELS, SSE_EVENTS } from '@serenemind/shared/chat';
import { normalizeModality, normalizeMood } from '@serenemind/shared/session';
import { evaluateSafety } from './safety/crisisDetector.js';
import { CRISIS_RESPONSE_TEMPLATE } from './safety/crisisResources.js';
import { auditAssistantResponse } from './safety/responseGuard.js';
import { extractIntakeContext } from './clinical/intakeContext.js';
import { buildSystemPrompt } from './clinical/systemPrompt.js';
import { buildContextWindow } from './memory/contextWindow.js';
import { summarizeSessionWithProvider } from './memory/sessionSummarizer.js';
import { resolveProvider } from './providers/providerInterface.js';

export { evaluateSafety } from './safety/crisisDetector.js';
export { CRISIS_RESOURCES } from './safety/crisisResources.js';
export { extractIntakeContext } from './clinical/intakeContext.js';
export { buildSystemPrompt } from './clinical/systemPrompt.js';

function streamStaticText(text, signal, onToken) {
  return new Promise((resolve, reject) => {
    const chunks = text.match(/\S+\s*|\n+/g) || [text];
    let index = 0;
    const step = () => {
      if (signal?.aborted) {
        reject(new DOMException('Aborted', 'AbortError'));
        return;
      }
      if (index >= chunks.length) {
        resolve(text);
        return;
      }
      onToken(chunks[index]);
      index += 1;
      setTimeout(step, 12);
    };
    step();
  });
}

export function createTherapyEngine(config = {}) {
  function getProvider() {
    return resolveProvider(config);
  }

  function getStatus() {
    const provider = getProvider();
    return {
      provider: provider.id,
      providerLabel: provider.label,
      model: provider.model,
      liveLLMConnected: Boolean(provider.isExternalLLM),
    };
  }

  async function streamTherapyReply({ messages = [], modality = 'reflective', mood = null, signal, onEvent }) {
    const resolvedModality = normalizeModality(modality);
    const resolvedMood = normalizeMood(mood);
    const provider = getProvider();

    const latestUserMessage = [...messages].reverse().find((m) => m.role === 'user')?.content || '';
    const safety = evaluateSafety(latestUserMessage);
    const intakeContext = extractIntakeContext(messages, resolvedMood);

    onEvent?.(SSE_EVENTS.META, {
      provider: provider.id,
      providerLabel: provider.label,
      model: provider.model,
      liveLLMConnected: Boolean(provider.isExternalLLM),
      modality: resolvedModality,
      mood: resolvedMood,
    });

    onEvent?.(SSE_EVENTS.SAFETY, safety);

    onEvent?.(SSE_EVENTS.CLINICAL_STATE, {
      phase: intakeContext.phase,
      turnCount: intakeContext.turnCount,
      themes: intakeContext.themes.map((t) => t.label),
      cognitivePatterns: intakeContext.cognitivePatterns.map((p) => p.label),
    });

    if (safety.level === CRISIS_LEVELS.CRISIS) {
      const fullText = await streamStaticText(CRISIS_RESPONSE_TEMPLATE, signal, (token) => {
        onEvent?.(SSE_EVENTS.TOKEN, { token });
      });
      return {
        content: fullText,
        safety,
        intakeContext,
        provider: provider.id,
        model: provider.model,
      };
    }

    const { rollingSummary, recentMessages } = buildContextWindow(messages);
    const systemPrompt = buildSystemPrompt({
      modality: resolvedModality,
      mood: resolvedMood,
      intakeContext,
      rollingSummary,
    });

    const content = await provider.stream({
      systemPrompt,
      messages: recentMessages,
      modality: resolvedModality,
      mood: resolvedMood,
      intakeContext,
      signal,
      onToken: (token) => {
        onEvent?.(SSE_EVENTS.TOKEN, { token });
      },
    });

    const audit = auditAssistantResponse(content);

    return {
      content,
      safety,
      audit,
      intakeContext,
      provider: provider.id,
      model: provider.model,
    };
  }

  async function summarizeSession({ messages = [], modality = 'reflective', mood = null }) {
    const provider = getProvider();
    return summarizeSessionWithProvider({
      provider,
      messages,
      modality: normalizeModality(modality),
      mood: normalizeMood(mood),
    });
  }

  return {
    getStatus,
    streamTherapyReply,
    summarizeSession,
  };
}
