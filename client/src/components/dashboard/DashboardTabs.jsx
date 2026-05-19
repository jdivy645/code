import { BarChart3, Fuel, Zap, MapPin } from 'lucide-react';

const TABS = [
  { id: 'overview', label: 'Overview', Icon: BarChart3 },
  { id: 'fuel', label: 'Fuel Analysis', Icon: Fuel },
  { id: 'electricity', label: 'Electricity Savings', Icon: Zap },
  { id: 'districts', label: 'District Insights', Icon: MapPin },
];

export default function DashboardTabs({ active, onChange }) {
  return (
    <div className="card-glow p-1.5 flex items-center gap-1 overflow-x-auto">
      {TABS.map((t) => {
        const Icon = t.Icon;
        const isActive = active === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
            aria-pressed={isActive}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
              isActive ? 'bg-primary text-cream shadow-soft' : 'text-textDark hover:bg-sand/70'
            }`}
          >
            <Icon className="w-4 h-4" />
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
