import { SSE_EVENTS, validateChatRequest, validateSummaryRequest } from '@serenemind/shared/chat';
import { createMessage } from '@serenemind/shared/session';

function writeSseEvent(res, event, data) {
  if (res.writableEnded) return;
  res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

export function createChatController({ therapyEngine, sessionStore }) {
  async function stream(req, res) {
    const parsed = validateChatRequest(req.body);
    if (!parsed.valid) {
      res.status(400).json({ error: parsed.error });
      return;
    }

    const { sessionId, message, modality, mood, ephemeral, history } = parsed.data;

    let session = !ephemeral && sessionId ? sessionStore.getSession(sessionId) : null;
    if (!ephemeral && !session) {
      session = sessionStore.createSession({ modality, mood, ephemeral: false });
    }

    const priorMessages =
      session && session.messages.length > 0
        ? session.messages.map((m) => ({ role: m.role, content: m.content }))
        : history;

    const userMessage = createMessage({ role: 'user', content: message });
    const conversation = [...priorMessages, { role: 'user', content: userMessage.content }];

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const abortController = new AbortController();
    res.on('close', () => {
      if (!res.writableEnded) {
        abortController.abort();
      }
    });

    try {
      const result = await therapyEngine.streamTherapyReply({
        messages: conversation,
        modality,
        mood,
        signal: abortController.signal,
        onEvent: (eventName, payload) => {
          writeSseEvent(res, eventName, {
            ...payload,
            sessionId: session?.id || sessionId || null,
          });
        },
      });

      const assistantMessage = createMessage({
        role: 'assistant',
        content: result.content,
        meta: {
          modality,
          provider: result.provider,
          model: result.model,
          safetyLevel: result.safety.level,
        },
      });

      if (session && !ephemeral) {
        sessionStore.saveSession({
          ...session,
          modality,
          mood: mood || session.mood,
          messages: [...session.messages, userMessage, assistantMessage],
        });
      }

      writeSseEvent(res, SSE_EVENTS.DONE, {
        sessionId: session?.id || sessionId || null,
        messageId: assistantMessage.id,
        createdAt: assistantMessage.createdAt,
        safetyLevel: result.safety.level,
      });
      res.end();
    } catch (error) {
      if (error?.name === 'AbortError') {
        res.end();
        return;
      }
      writeSseEvent(res, SSE_EVENTS.ERROR, {
        error: 'Unable to complete the response right now. Please try sending again.',
      });
      res.end();
    }
  }

  async function summarize(req, res) {
    const parsed = validateSummaryRequest(req.body);
    if (!parsed.valid) {
      res.status(400).json({ error: parsed.error });
      return;
    }

    const { sessionId, messages, modality, mood } = parsed.data;
    const stored = sessionId ? sessionStore.getSession(sessionId) : null;
    const transcript =
      stored && stored.messages.length > 0
        ? stored.messages
        : messages;

    if (transcript.length === 0) {
      res.status(400).json({ error: 'Add at least one message before generating a session summary.' });
      return;
    }

    const summary = await therapyEngine.summarizeSession({
      messages: transcript,
      modality: stored?.modality || modality,
      mood: stored?.mood || mood,
    });

    res.json({ summary });
  }

  return { stream, summarize };
}
