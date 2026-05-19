export default function SuggestedQuestions({ items, onPick, disabled }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="suggested-chips" aria-label="Suggested questions">
      {items.map((q) => (
        <button
          key={q}
          type="button"
          className="chip"
          onClick={() => onPick(q)}
          disabled={disabled}
        >
          {q}
        </button>
      ))}
    </div>
  );
}
