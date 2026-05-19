import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Leaf, MessageSquare } from 'lucide-react';
import ChatbotHeader from './ChatbotHeader.jsx';
import ChatbotMessages from './ChatbotMessages.jsx';
import ChatbotInput from './ChatbotInput.jsx';
import SuggestedQuestions from './SuggestedQuestions.jsx';
import {
  sendChatMessage,
  getOrCreateSessionId,
  pageContextFromPath,
} from '../../services/chatbotService.js';
import './chatbot.css';

const WELCOME = {
  id: 'welcome',
  role: 'bot',
  text:
    "Namaste! I am **Green Mitra**, your carbon assistant. I can help you understand fuel emissions, " +
    "electricity carbon savings, dashboard results, and simple ways to reduce your carbon footprint in Rajasthan. " +
    "What would you like to know?",
};

const DEFAULT_CHIPS = [
  'How is petrol emission calculated?',
  'How is diesel emission calculated?',
  'How do I calculate electricity savings?',
  'What does the dashboard show?',
  'How can I reduce my carbon footprint?',
  'Why is 2-wheeler fuel fixed as petrol?',
  'Explain my result in simple words',
  'Give electricity saving tips',
];

function uid() {
  return `m_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export default function ChatbotWidget() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggested, setSuggested] = useState(DEFAULT_CHIPS);
  const sessionIdRef = useRef(null);

  if (sessionIdRef.current === null) {
    sessionIdRef.current = getOrCreateSessionId();
  }

  const pageContext = useMemo(() => pageContextFromPath(location.pathname), [location.pathname]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    function onKey(e) {
      if (e.key === 'Escape') setIsOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const handleSend = useCallback(
    async (forcedText) => {
      const text = (forcedText ?? input).trim();
      if (!text || isLoading) return;

      const userMsg = { id: uid(), role: 'user', text };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      setIsLoading(true);

      try {
        const history = messages
          .filter((m) => m.role !== 'system')
          .slice(-6)
          .map((m) => ({
            role: m.role === 'bot' ? 'assistant' : 'user',
            content: m.text,
          }));

        const res = await sendChatMessage({
          message: text,
          sessionId: sessionIdRef.current,
          pageContext,
          history,
        });

        const reply = res?.reply || 'Sorry, I could not generate a reply right now.';
        setMessages((prev) => [...prev, { id: uid(), role: 'bot', text: reply }]);
        if (Array.isArray(res?.suggestedQuestions) && res.suggestedQuestions.length) {
          setSuggested(res.suggestedQuestions);
        }
      } catch (err) {
        setMessages((prev) => [
          ...prev,
          {
            id: uid(),
            role: 'system',
            text:
              err?.message?.length < 160
                ? err.message
                : 'Sorry, I am having trouble answering right now. You can still use the calculator, and I can help again in a moment.',
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [input, isLoading, messages, pageContext]
  );

  const handleReset = useCallback(() => {
    setMessages([WELCOME]);
    setSuggested(DEFAULT_CHIPS);
    setInput('');
  }, []);

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          className="chatbot-launcher"
          aria-label="Open carbon assistant"
          onClick={() => setIsOpen(true)}
        >
          <span className="pulse-ring" aria-hidden="true" />
          <Leaf className="w-6 h-6" />
          <span className="launcher-tip">Ask Carbon Assistant</span>
        </button>
      )}

      {isOpen && (
        <section
          className="chatbot-panel"
          role="dialog"
          aria-modal="false"
          aria-label="Green Mitra carbon assistant"
        >
          <ChatbotHeader onClose={() => setIsOpen(false)} onReset={handleReset} />
          <div className="chatbot-body">
            <ChatbotMessages messages={messages} isLoading={isLoading} />
            <SuggestedQuestions
              items={suggested}
              onPick={(q) => handleSend(q)}
              disabled={isLoading}
            />
            <ChatbotInput
              value={input}
              onChange={setInput}
              onSend={() => handleSend()}
              disabled={isLoading}
            />
            <div className="chatbot-footer-note">
              This assistant stores anonymous chat data only to improve guidance. Do not share personal details.
            </div>
          </div>
          {/* tiny floating icon hint - hidden but accessible */}
          <span style={{ position: 'absolute', left: -9999 }}><MessageSquare aria-hidden="true" /></span>
        </section>
      )}
    </>
  );
}
