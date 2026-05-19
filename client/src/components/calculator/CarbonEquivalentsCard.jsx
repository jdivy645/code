import { TreePine, Lightbulb, Smartphone, Car, Sparkles } from 'lucide-react';

const EQUIVALENTS = [
  {
    icon: Car,
    kg: '1 kg',
    label: 'CO₂ ≈ driving',
    detail: '~5 km in a petrol car',
    tone: 'from-sand/70 to-sand/30',
    ring: 'ring-warningAmber/30',
  },
  {
    icon: Lightbulb,
    kg: '1 kg',
    label: 'CO₂ ≈ powering',
    detail: 'a 60W bulb for ~14 hours',
    tone: 'from-cream/80 to-warningAmber/10',
    ring: 'ring-warningAmber/30',
  },
  {
    icon: Smartphone,
    kg: '1 kg',
    label: 'CO₂ ≈ charging',
    detail: 'a smartphone ~120 times',
    tone: 'from-sage/30 to-cream',
    ring: 'ring-sageBorder/40',
  },
  {
    icon: TreePine,
    kg: '21 kg',
    label: 'CO₂ ≈ absorbed by',
    detail: '1 mature tree in a month',
    tone: 'from-successGreen/15 to-sage/20',
    ring: 'ring-successGreen/30',
  },
];

export default function CarbonEquivalentsCard() {
  return (
    <div className="card-glow p-5 sm:p-6 lg:p-7 relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-sage/30 blur-2xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-warningAmber/15 blur-2xl" />

      <div className="relative flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="kpi-icon bg-sage/60 animate-float-slow">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-primary-deep">
              Visualize your carbon
            </h3>
            <p className="text-xs sm:text-sm text-textMuted">
              Real-world reference points for every kilogram of CO₂.
            </p>
          </div>
        </div>
      </div>

      <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-3">
        {EQUIVALENTS.map(({ icon: Icon, kg, label, detail, tone, ring }) => (
          <div
            key={detail}
            className={`group rounded-2xl bg-gradient-to-br ${tone} border border-[rgba(6,64,43,0.10)] p-3.5 hover:shadow-soft transition-shadow ring-1 ${ring}`}
          >
            <div className="w-9 h-9 rounded-full bg-cream flex items-center justify-center text-primary-deep shadow-sm group-hover:scale-105 transition-transform">
              <Icon className="w-4.5 h-4.5" />
            </div>
            <div className="mt-2 text-[10px] uppercase tracking-wider font-bold text-textMuted">
              {label}
            </div>
            <div className="text-base sm:text-lg font-extrabold text-primary-deep leading-tight">
              {kg}
            </div>
            <div className="text-xs text-textDark mt-0.5 leading-snug">
              {detail}
            </div>
          </div>
        ))}
      </div>

      <div className="relative mt-4 text-xs text-textMuted bg-sand/60 rounded-xl px-3 py-2 leading-relaxed">
        These are rough averages for orientation. Your saved result still uses the exact RSPCB
        formula shown above.
      </div>
    </div>
  );
}
