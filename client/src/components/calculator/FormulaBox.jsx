import { Calculator } from 'lucide-react';

export default function FormulaBox({ formula, note }) {
  return (
    <div className="card p-4 bg-sand/60 border-sageBorder/40">
      <div className="flex items-center gap-2 mb-2">
        <Calculator className="w-4 h-4 text-primary-deep" />
        <span className="text-xs font-bold uppercase tracking-wide text-primary-deep">
          Formula used
        </span>
      </div>
      <code className="block text-sm text-textDark bg-cream/80 rounded-md px-3 py-2">
        {formula}
      </code>
      {note && <p className="text-xs text-textMuted mt-2">{note}</p>}
    </div>
  );
}
