import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Do I need to log in?',
    a: 'No. This tool does not have any login, signup, or account system. Just open and calculate.',
  },
  {
    q: 'What data do you store?',
    a: 'Only your calculator inputs and optionally your district and user category. No name, phone number, email, address, or any personal identifier is collected.',
  },
  {
    q: 'Is the dashboard public?',
    a: 'Yes. Anyone can view aggregated, anonymous insights — there is no admin panel.',
  },
  {
    q: 'How is the carbon value calculated?',
    a: 'The backend uses fixed formulas defined in the RSPCB project brief. The frontend shows a live preview; the server result is the final saved value.',
  },
  {
    q: 'Why two decimal places only?',
    a: 'For readability and consistency across the dashboard. All values are rounded to two decimals.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <div>
      <h2 className="text-2xl font-bold text-primary-deep mb-4">Frequently asked questions</h2>
      <div className="space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="card">
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="w-full flex items-center justify-between p-4 text-left"
                aria-expanded={isOpen}
              >
                <span className="font-semibold text-textDark">{f.q}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="px-4 pb-4 text-sm text-textMuted">{f.a}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
