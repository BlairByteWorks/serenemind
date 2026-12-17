import { useState, useRef, useCallback, useEffect } from 'react';
import { SSE_EVENTS } from '@serenemind/shared/chat';
import { createMessage } from '@serenemind/shared/session';
import {
  fetchEngineHealth,
  streamTherapyMessage,
  fetchSessionSummary,
  deleteRemoteSession,
} from '../services/apiClient';

export function useTherapyStream({
  initialSession = null,
  initialModality = 'reflective',
  onPersistSession,
} = {}) {
  const [localId, setLocalId] = useState(
    () => initialSession?.id || `local_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
  );
  const [remoteSessionId, setRemoteSessionId] = useState(initialSession?.remoteSessionId || null);
  const [modality, setModality] = useState(initialSession?.modality || initialModality);
  const [mood, setMood] = useState(initialSession?.mood || null);
  const [ephemeral, setEphemeral] = useState(false);
  const [messages, setMessages] = useState(initialSession?.messages || []);
  const [summary, setSummary] = useState(initialSession?.summary || null);

  const [isStreaming, setIsStreaming] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [safety, setSafety] = useState(null);
  const [clinicalState, setClinicalState] = useState({
    phase: 'opening',
    turnCount: 0,
    themes: [],
    cognitivePatterns: [],
  });
  const [engineMeta, setEngineMeta] = useState(null);
  const [error, setError] = useState(null);

  const abortRef = useRef(null);
  const persistRef = useRef(onPersistSession);

  useEffect(() => {
    persistRef.current = onPersistSession;
  }, [onPersistSession]);

  useEffect(() => {
    let active = true;
    fetchEngineHealth()
      .then((health) => {
        if (active && health?.engine) {
          setEngineMeta(health.engine);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const persistSnapshot = useCallback(
    (nextMessages, nextSummary = summary, nextRemoteId = remoteSessionId) => {
      if (ephemeral || nextMessages.length === 0) return;
      persistRef.current?.({
        id: localId,
        remoteSessionId: nextRemoteId,
        modality,
        mood,
        ephemeral: false,
        messages: nextMessages,
        summary: nextSummary,
      });
    },
    [ephemeral, localId, modality, mood, remoteSessionId, summary]
  );

  const stopStreaming = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setIsStreaming(false);
  }, []);

  const sendMessage = useCallback(
    async (rawText) => {
      const text = String(rawText || '').trim();
      if (!text || isStreaming) return;

      setError(null);
      const userMsg = createMessage({ role: 'user', content: text });
      const assistantId = `msg_ai_${Date.now()}`;
      const placeholderAi = createMessage({
        id: assistantId,
        role: 'assistant',
        content: '',
      });

      const historyPayload = messages.map((m) => ({ role: m.role, content: m.content }));
      const nextWithPlaceholder = [...messages, userMsg, placeholderAi];
      setMessages(nextWithPlaceholder);
      setIsStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      let accumulated = '';
      let latestRemoteId = remoteSessionId;
      let latestSafetyLevel = 'none';

      try {
        await streamTherapyMessage({
          sessionId: ephemeral ? null : remoteSessionId,
          message: text,
          modality,
          mood,
          ephemeral,
          history: historyPayload,
          signal: controller.signal,
          onEvent: (eventName, payload) => {
            if (payload?.sessionId && !ephemeral) {
              latestRemoteId = payload.sessionId;
              setRemoteSessionId(payload.sessionId);
            }

            if (eventName === SSE_EVENTS.META) {
              setEngineMeta({
                provider: payload.provider,
                providerLabel: payload.providerLabel,
                model: payload.model,
                liveLLMConnected: payload.liveLLMConnected,
              });
            } else if (eventName === SSE_EVENTS.SAFETY) {
              latestSafetyLevel = payload.level || 'none';
              if (payload.triggered) {
                setSafety(payload);
              }
            } else if (eventName === SSE_EVENTS.CLINICAL_STATE) {
              setClinicalState({
                phase: payload.phase || 'opening',
                turnCount: payload.turnCount || 0,
                themes: payload.themes || [],
                cognitivePatterns: payload.cognitivePatterns || [],
              });
            } else if (eventName === SSE_EVENTS.TOKEN && payload.token) {
              accumulated += payload.token;
              setMessages((prev) =>
                prev.map((m) => (m.id === assistantId ? { ...m, content: accumulated } : m))
              );
            } else if (eventName === SSE_EVENTS.ERROR) {
              setError(payload.error || 'Response interrupted.');
            }
          },
        });

        const finalized = [
          ...messages,
          userMsg,
          createMessage({
            id: assistantId,
            role: 'assistant',
            content: accumulated || 'Take a quiet breath — I am here whenever you are ready to continue.',
            meta: { modality, safetyLevel: latestSafetyLevel },
          }),
        ];
        setMessages(finalized);
        persistSnapshot(finalized, summary, latestRemoteId);
      } catch (err) {
        if (err?.name !== 'AbortError') {
          setError(err?.message || 'Unable to reach the SereneMind therapy server.');
          setMessages((prev) => prev.filter((m) => m.id !== assistantId || m.content.trim().length > 0));
        }
      } finally {
        abortRef.current = null;
        setIsStreaming(false);
      }
    },
    [ephemeral, isStreaming, messages, modality, mood, persistSnapshot, remoteSessionId, summary]
  );

  const generateSummary = useCallback(async () => {
    if (messages.length === 0 || isSummarizing) return null;
    setIsSummarizing(true);
    setError(null);
    try {
      const result = await fetchSessionSummary({
        sessionId: ephemeral ? null : remoteSessionId,
        messages,
        modality,
        mood,
      });
      setSummary(result);
      persistSnapshot(messages, result, remoteSessionId);
      return result;
    } catch (err) {
      setError(err?.message || 'Unable to create session reflection right now.');
      return null;
    } finally {
      setIsSummarizing(false);
    }
  }, [ephemeral, isSummarizing, messages, modality, mood, persistSnapshot, remoteSessionId]);

  const resetSession = useCallback(() => {
    stopStreaming();
    if (remoteSessionId) {
      deleteRemoteSession(remoteSessionId);
    }
    setLocalId(`local_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
    setRemoteSessionId(null);
    setMessages([]);
    setSummary(null);
    setSafety(null);
    setError(null);
    setClinicalState({ phase: 'opening', turnCount: 0, themes: [], cognitivePatterns: [] });
  }, [remoteSessionId, stopStreaming]);

  const loadSavedSession = useCallback(
    (record) => {
      stopStreaming();
      setLocalId(record.id);
      setRemoteSessionId(record.remoteSessionId || null);
      setModality(record.modality || 'reflective');
      setMood(record.mood || null);
      setMessages(record.messages || []);
      setSummary(record.summary || null);
      setEphemeral(false);
      setSafety(null);
      setError(null);
    },
    [stopStreaming]
  );

  return {
    localId,
    modality,
    setModality,
    mood,
    setMood,
    ephemeral,
    setEphemeral,
    messages,
    summary,
    isStreaming,
    isSummarizing,
    safety,
    dismissSafety: () => setSafety(null),
    clinicalState,
    engineMeta,
    error,
    sendMessage,
    stopStreaming,
    generateSummary,
    resetSession,
    loadSavedSession,
  };
}
