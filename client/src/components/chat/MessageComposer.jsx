import { useState, useRef } from 'react';
import { ArrowUp, Square } from 'lucide-react';

export default function MessageComposer({ isStreaming, onSend, onStop }) {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  const resize = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 168)}px`;
  };

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed || isStreaming) return;
    onSend(trimmed);
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="border-t border-sm-border bg-sm-bg px-4 sm:px-8 py-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-end gap-2 rounded-3xl border border-sm-border-strong bg-sm-surface shadow-sm-sm px-4 py-2.5 transition-colors focus-within:border-sm-primary">
          <textarea
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              resize();
            }}
            onKeyDown={handleKeyDown}
            placeholder="Write what is on your mind..."
            aria-label="Message SereneMind"
            className="flex-1 bg-transparent border-0 outline-none resize-none py-1.5 text-[15px] leading-relaxed max-h-[168px] text-sm-ink placeholder:text-sm-ink-muted sm-scroll"
          />

          {isStreaming ? (
            <button
              type="button"
              onClick={onStop}
              aria-label="Stop response"
              className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-sm-clay-soft text-sm-clay transition-colors hover:opacity-90"
            >
              <Square className="w-4 h-4 fill-current" />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={!value.trim()}
              aria-label="Send message"
              className="shrink-0 w-10 h-10 rounded-full sm-btn-primary"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between mt-2 px-2 text-[11px] text-sm-ink-muted">
          <span>Enter to send · Shift + Enter for a new line</span>
          <span>AI companion · Not emergency care</span>
        </div>
      </div>
    </div>
  );
}
