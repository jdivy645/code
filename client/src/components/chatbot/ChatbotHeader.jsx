import { Leaf, X, RotateCcw } from 'lucide-react';

export default function ChatbotHeader({ onClose, onReset }) {
  return (
    <div className="chatbot-header">
      <span className="avatar" aria-hidden="true">
        <Leaf className="w-5 h-5" />
      </span>
      <div className="titles">
        <h3>Green Mitra</h3>
        <p>Carbon guidance for Rajasthan</p>
      </div>
      <button
        type="button"
        className="reset-btn"
        aria-label="Restart conversation"
        onClick={onReset}
        title="Restart conversation"
      >
        <RotateCcw className="w-4 h-4" />
      </button>
      <button
        type="button"
        className="close-btn"
        aria-label="Close carbon assistant"
        onClick={onClose}
        title="Close"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
