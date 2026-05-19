import { useRef, useEffect } from 'react';
import { Send } from 'lucide-react';

export default function ChatbotInput({ value, onChange, onSend, disabled, maxLength = 800 }) {
  const ref = useRef(null);

  useEffect(() => {
    const ta = ref.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = `${Math.min(ta.scrollHeight, 110)}px`;
  }, [value]);

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!disabled) onSend();
    }
  }

  const canSend = !disabled && value.trim().length > 0;

  return (
    <form
      className="chatbot-input"
      onSubmit={(e) => {
        e.preventDefault();
        if (canSend) onSend();
      }}
    >
      <textarea
        ref={ref}
        rows={1}
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, maxLength))}
        onKeyDown={handleKeyDown}
        placeholder="Ask about carbon emission..."
        aria-label="Type your question for Green Mitra"
        maxLength={maxLength}
      />
      <button
        type="submit"
        className="send-btn"
        disabled={!canSend}
        aria-label="Send message"
      >
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}
