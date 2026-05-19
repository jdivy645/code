import { useEffect, useRef } from 'react';
import { Leaf } from 'lucide-react';

function renderInline(text) {
  // Basic, safe inline markdown: **bold**, `code`, *italic*
  const parts = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  let last = 0;
  let m;
  let i = 0;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const token = m[0];
    if (token.startsWith('**')) {
      parts.push(<strong key={`b-${i++}`}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('`')) {
      parts.push(<code key={`c-${i++}`}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith('*')) {
      parts.push(<em key={`i-${i++}`}>{token.slice(1, -1)}</em>);
    }
    last = m.index + token.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function MessageContent({ text }) {
  const lines = String(text).split('\n');
  return (
    <>
      {lines.map((line, i) => (
        <span key={i}>
          {renderInline(line)}
          {i < lines.length - 1 ? <br /> : null}
        </span>
      ))}
    </>
  );
}

export default function ChatbotMessages({ messages, isLoading }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isLoading]);

  return (
    <div className="chatbot-messages" role="log" aria-live="polite" aria-atomic="false">
      {messages.map((m) => {
        if (m.role === 'system') {
          return (
            <div key={m.id} className="msg-row bot">
              <div className="bubble system">
                <MessageContent text={m.text} />
              </div>
            </div>
          );
        }
        if (m.role === 'bot') {
          return (
            <div key={m.id} className="msg-row bot">
              <span className="bot-avatar" aria-hidden="true">
                <Leaf className="w-3.5 h-3.5" />
              </span>
              <div className="bubble bot">
                <MessageContent text={m.text} />
              </div>
            </div>
          );
        }
        return (
          <div key={m.id} className="msg-row user">
            <div className="bubble user">
              <MessageContent text={m.text} />
            </div>
          </div>
        );
      })}

      {isLoading && (
        <div className="msg-row bot" aria-label="Green Mitra is typing">
          <span className="bot-avatar" aria-hidden="true">
            <Leaf className="w-3.5 h-3.5" />
          </span>
          <div className="bubble bot typing">
            <span />
            <span />
            <span />
          </div>
        </div>
      )}

      <div ref={endRef} />
    </div>
  );
}
