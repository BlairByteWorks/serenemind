import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { SereneMindMark } from '../brand/SereneMindLogo';
import MoodCheckIn from './MoodCheckIn';

const STARTER_PROMPTS = [
  {
    label: 'Feeling overwhelmed',
    text: 'Everything on my plate has felt too heavy lately, and I am struggling to find a quiet moment to catch up.',
  },
  {
    label: 'Racing thoughts at night',
    text: 'My mind keeps racing at night replaying conversations and worrying about what could go wrong tomorrow.',
  },
  {
    label: 'Relationship tension',
    text: 'I had a difficult conversation with someone close to me and I cannot tell if I am overreacting or setting a healthy boundary.',
  },
  {
    label: 'Harsh self-criticism',
    text: 'I feel like I should be handling my responsibilities much better than I am, and my inner critic will not let up.',
  },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function formatTime(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

export default function MessageList({ messages, isStreaming, mood, onSelectMood, onPromptSelect }) {
  const baseUrl = import.meta.env.BASE_URL;
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isStreaming]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 overflow-y-auto sm-scroll px-5 sm:px-8 py-8 flex flex-col justify-center">
        <div className="max-w-xl mx-auto w-full flex flex-col items-center text-center gap-6">
          {/* Calm ambient visual strip */}
          <div className="relative w-full h-28 sm:h-32 rounded-2xl overflow-hidden border border-sm-border shadow-sm-sm">
            <img
              src={`${baseUrl}images/journal-reflection.jpg`}
              alt="Open journal on a sunlit wooden table"
              className="w-full h-full object-cover sm-photo"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(16,24,21,0.12) 0%, rgba(16,24,21,0.45) 100%)',
              }}
            />
            <div className="absolute bottom-3 left-3.5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/35 backdrop-blur-md text-white text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8fb8a2]" />
              <span>Private Sanctuary</span>
            </div>
          </div>

          <div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-sm-ink m-0">
              {getGreeting()}. What is on your mind?
            </h1>
            <p className="text-sm text-sm-ink-secondary mt-2 mb-0">
              Share openly — there is no right way to begin.
            </p>
          </div>

          <div className="w-full rounded-2xl p-4 border border-sm-border bg-sm-surface text-left">
            <MoodCheckIn mood={mood} onSelect={onSelectMood} />
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
            {STARTER_PROMPTS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onPromptSelect(item.text)}
                className="px-4 py-3 rounded-2xl border border-sm-border bg-sm-surface shadow-sm-sm transition-all flex items-center justify-between gap-2 text-left hover:-translate-y-0.5 hover:border-sm-primary"
              >
                <span className="text-xs font-semibold text-sm-ink">{item.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-sm-primary shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const firstMsgDate = messages[0]?.createdAt
    ? new Date(messages[0].createdAt).toLocaleDateString([], { month: 'long', day: 'numeric' })
    : 'Today';

  return (
    <div
      className="flex-1 overflow-y-auto sm-scroll px-4 sm:px-8 py-6"
      aria-live="polite"
      aria-relevant="additions text"
    >
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        <div className="flex justify-center">
          <span className="text-[11px] font-medium px-3 py-1 rounded-full border border-sm-border bg-sm-surface-muted text-sm-ink-muted">
            Private Session · {firstMsgDate}
          </span>
        </div>

        {messages.map((msg, idx) => {
          const isUser = msg.role === 'user';
          const isLastStreaming = !isUser && isStreaming && idx === messages.length - 1;

          if (isUser) {
            return (
              <div key={msg.id} className="flex flex-col items-end gap-1">
                <div className="max-w-[85%] sm:max-w-[75%] px-5 py-3.5 rounded-3xl rounded-br-md text-[15px] leading-relaxed whitespace-pre-wrap bg-sm-primary text-sm-primary-ink">
                  {msg.content}
                </div>
                <span className="text-[11px] px-1 text-sm-ink-muted">
                  {formatTime(msg.createdAt)}
                </span>
              </div>
            );
          }

          return (
            <div key={msg.id} className="flex items-start gap-3.5">
              <div className="mt-1 shrink-0">
                <SereneMindMark size={30} />
              </div>
              <div className="flex flex-col gap-1 max-w-[88%] sm:max-w-[82%]">
                <div className="px-5 py-4 rounded-3xl rounded-tl-md border border-sm-border bg-sm-surface text-sm-ink shadow-sm-sm text-[15px] leading-[1.7] whitespace-pre-wrap">
                  {msg.content ? (
                    <>
                      {msg.content}
                      {isLastStreaming && <span className="sm-stream-caret" aria-hidden="true" />}
                    </>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-xs text-sm-ink-muted">
                      <span>Listening thoughtfully</span>
                      <span className="sm-stream-caret" aria-hidden="true" />
                    </span>
                  )}
                </div>
                <span className="text-[11px] px-1 text-sm-ink-muted">
                  SereneMind · {formatTime(msg.createdAt)}
                </span>
              </div>
            </div>
          );
        })}

        <div ref={endRef} />
      </div>
    </div>
  );
}
