const DEFAULT_ANTHROPIC_URL = 'https://api.anthropic.com/v1/messages';
const DEFAULT_ANTHROPIC_MODEL = 'claude-sonnet-4-20250514';

export function createAnthropicProvider({ apiKey, baseUrl, model }) {
  const endpoint = baseUrl
    ? `${baseUrl.replace(/\/+$/, '')}/v1/messages`
    : DEFAULT_ANTHROPIC_URL;
  const resolvedModel = model || DEFAULT_ANTHROPIC_MODEL;

  async function stream({ systemPrompt, messages, signal, onToken, maxTokens = 700 }) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: resolvedModel,
        max_tokens: maxTokens,
        temperature: 0.65,
        stream: true,
        system: systemPrompt,
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
      }),
      signal,
    });

    if (!response.ok || !response.body) {
      const detail = await response.text().catch(() => '');
      throw new Error(`Anthropic streaming error (${response.status}): ${detail.slice(0, 220)}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let fullText = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line.startsWith('data:')) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === '[DONE]') continue;

        let parsed;
        try {
          parsed = JSON.parse(payload);
        } catch {
          continue;
        }

        if (parsed.type === 'content_block_delta' && parsed.delta?.type === 'text_delta' && parsed.delta.text) {
          fullText += parsed.delta.text;
          onToken(parsed.delta.text);
        }
      }
    }

    return fullText.trim();
  }

  async function complete({ systemPrompt, messages, maxTokens = 500 }) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: resolvedModel,
        max_tokens: maxTokens,
        temperature: 0.35,
        system: systemPrompt,
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
      }),
    });

    if (!response.ok) {
      throw new Error(`Anthropic completion error (${response.status})`);
    }

    const data = await response.json();
    const textBlock = Array.isArray(data.content) ? data.content.find((c) => c.type === 'text') : null;
    return textBlock?.text?.trim() || '';
  }

  return {
    id: 'anthropic',
    label: 'Anthropic Claude',
    model: resolvedModel,
    isExternalLLM: true,
    stream,
    complete,
  };
}
