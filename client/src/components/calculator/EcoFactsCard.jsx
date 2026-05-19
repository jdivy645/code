import { useEffect, useState } from 'react';
import { Sparkles, ChevronRight, Leaf } from 'lucide-react';

const FACTS = [
  {
    title: 'Rajasthan leads in solar',
    body: 'Rajasthan hosts India\'s largest solar park at Bhadla — 2,245 MW capacity, offsetting millions of tonnes of CO₂ each year.',
  },
  {
    title: 'A tree\'s lifetime',
    body: 'One mature neem tree can absorb roughly 22 kg of CO₂ in a year — about what an average two-wheeler emits over 330 km.',
  },
  {
    title: 'Switching off helps',
    body: 'Turning off just one 60-watt bulb for 10 hours a day saves nearly 21 kg of CO₂ over a month.',
  },
  {
    title: 'Diesel vs petrol',
    body: 'Diesel releases ~16% more CO₂ per litre than petrol, but burns more efficiently — fuel choice matters more than you think.',
  },
  {
    title: 'Carpooling cuts emissions',
    body: 'Sharing a car with one passenger cuts your personal travel emissions in half — the simplest carbon hack there is.',
  },
  {
    title: 'Thar\'s green push',
    body: 'Rajasthan has added over 1.2 billion saplings since 2015 under afforestation drives — every drop counts.',
  },
];

export default function EcoFactsCard() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIdx((i) => (i + 1) % FACTS.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  const fact = FACTS[idx];

  return (
    <div className="card-glow p-6 relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-warningAmber/15 blur-2xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-14 -left-14 w-40 h-40 rounded-full bg-sage/30 blur-2xl" />

      <div className="relative flex items-center justify-between">
        <span className="pill-amber">
          <Sparkles className="w-3.5 h-3.5" /> Did you know?
        </span>
        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % FACTS.length)}
          aria-label="Next fact"
          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-sand/80 hover:bg-sage/60 text-primary-deep transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div key={idx} className="relative mt-4 animate-[fadeRise_0.7s_ease-out_both]">
        <h4 className="text-lg font-extrabold text-primary-deep flex items-center gap-2">
          <Leaf className="w-4 h-4 text-successGreen animate-float-fast" />
          {fact.title}
        </h4>
        <p className="text-sm text-textMuted mt-1.5 leading-relaxed">
          {fact.body}
        </p>
      </div>

      <div className="relative mt-4 flex items-center gap-1.5">
        {FACTS.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all ${
              i === idx ? 'w-6 bg-primary' : 'w-1.5 bg-sand'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
