import { Lightbulb, TreePine, Wind, Droplets, Recycle, Bus } from 'lucide-react';

const VEHICLE_TIPS = [
  { icon: Bus, text: 'Share rides or use public transport once a week.' },
  { icon: Wind, text: 'Keep tyre pressure correct — under-inflated tyres burn ~3% extra fuel.' },
  { icon: TreePine, text: '21 kg of CO₂ ≈ what one mature tree absorbs in a month.' },
];

const ELECTRICITY_TIPS = [
  { icon: Lightbulb, text: 'Swap remaining bulbs to LED — uses ~80% less energy.' },
  { icon: Droplets, text: 'Set water heater to 50°C; saves both energy and CO₂.' },
  { icon: Recycle, text: 'Switching off standby appliances saves 5–10% household power.' },
];

export default function TipsPanel({ mode }) {
  const tips = mode === 'electricity' ? ELECTRICITY_TIPS : VEHICLE_TIPS;
  const heading = mode === 'electricity' ? 'Save more electricity' : 'Drive cleaner';

  return (
    <div className="card-glow p-6 relative overflow-hidden h-full flex flex-col">
      <div className="absolute -bottom-12 -right-10 w-40 h-40 rounded-full bg-sage/30 blur-2xl" />
      <div className="relative flex items-center gap-2 mb-3">
        <div className="kpi-icon bg-sage/60 animate-float-slow">
          <Lightbulb className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-bold text-primary-deep">{heading}</h3>
      </div>
      <ul className="relative space-y-3">
        {tips.map((t, i) => {
          const Icon = t.icon;
          return (
            <li key={i} className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-full bg-cream border border-[rgba(6,64,43,0.10)] flex items-center justify-center text-primary-deep shrink-0">
                <Icon className="w-4 h-4" />
              </span>
              <span className="text-sm text-textDark leading-relaxed">{t.text}</span>
            </li>
          );
        })}
      </ul>
      <div className="relative mt-5 text-xs text-textMuted bg-sand/60 rounded-xl px-3 py-2">
        Tips are illustrative and not part of the formula. Your saved result still uses the
        RSPCB factor.
      </div>
    </div>
  );
}
