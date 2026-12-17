import { createAnthropicProvider } from './anthropicProvider.js';
import { createOpenAIProvider } from './openaiProvider.js';
import { createClinicalFallbackProvider } from './clinicalFallbackProvider.js';

/**
 * Resolves the active streaming LLM provider using explicit APP_* credentials only.
 * Never falls back to sandbox-reserved ANTHROPIC_API_KEY or OPENAI_API_KEY.
 */
export function resolveProvider(config = {}) {
  const env = config.env || process.env;
  const requested = String(config.provider || env.THERAPY_MODEL_PROVIDER || 'auto').toLowerCase();
  const modelOverride = config.model || env.THERAPY_MODEL_NAME || '';

  const anthropicKey = config.anthropicApiKey || env.APP_ANTHROPIC_API_KEY || '';
  const anthropicBaseUrl = config.anthropicBaseUrl || env.APP_ANTHROPIC_BASE_URL || '';
  const openaiKey = config.openaiApiKey || env.APP_OPENAI_API_KEY || '';
  const openaiBaseUrl = config.openaiBaseUrl || env.APP_OPENAI_BASE_URL || '';

  if (requested === 'anthropic' && anthropicKey) {
    return createAnthropicProvider({
      apiKey: anthropicKey,
      baseUrl: anthropicBaseUrl,
      model: modelOverride,
    });
  }

  if (requested === 'openai' && openaiKey) {
    return createOpenAIProvider({
      apiKey: openaiKey,
      baseUrl: openaiBaseUrl,
      model: modelOverride,
    });
  }

  if (requested === 'auto') {
    if (anthropicKey) {
      return createAnthropicProvider({
        apiKey: anthropicKey,
        baseUrl: anthropicBaseUrl,
        model: modelOverride,
      });
    }
    if (openaiKey) {
      return createOpenAIProvider({
        apiKey: openaiKey,
        baseUrl: openaiBaseUrl,
        model: modelOverride,
      });
    }
  }

  return createClinicalFallbackProvider();
}
