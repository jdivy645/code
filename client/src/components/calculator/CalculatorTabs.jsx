import { Car, Zap } from 'lucide-react';

export default function CalculatorTabs({ active, onChange }) {
  const tabs = [
    { key: 'vehicle', label: 'Vehicle / Fuel', icon: Car },
    { key: 'electricity', label: 'Electricity Saving', icon: Zap },
  ];
  return (
    <div
      role="tablist"
      aria-label="Calculator type"
      className="flex w-full md:w-auto md:inline-flex p-1.5 rounded-2xl bg-cream/90 border border-[rgba(6,64,43,0.10)] shadow-card backdrop-blur"
    >
      {tabs.map((t) => {
        const Icon = t.icon;
        const isActive = active === t.key;
        return (
          <button
            key={t.key}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(t.key)}
            className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-3 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
              isActive
                ? 'bg-primary text-cream shadow-soft scale-[1.02]'
                : 'text-textDark hover:bg-sand/70'
            }`}
          >
            <Icon className={`w-4 h-4 shrink-0 ${isActive ? '' : 'text-primary-deep'}`} /> {t.label}
          </button>
        );
      })}
    </div>
  );
}
