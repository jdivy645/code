import { Info, Zap, Car, Leaf, MapPin } from 'lucide-react';

const ROWS = [
  {
    Icon: Zap,
    title: 'Carbon Saved',
    body: 'Estimated CO₂ avoided through electricity zero-use hours submitted by citizens.',
  },
  {
    Icon: Car,
    title: 'Vehicle Emission',
    body: 'Estimated CO₂ produced by petrol and diesel travel from submitted vehicle calculations.',
  },
  {
    Icon: Leaf,
    title: 'Net Green Impact',
    body: 'Carbon Saved minus Vehicle Emission. Positive means the community saved more than it emitted.',
  },
  {
    Icon: MapPin,
    title: 'District Rank',
    body: 'How a district compares to the rest of Rajasthan by total saving contribution.',
  },
];

export default function ExplanationCard() {
  return (
    <div className="card-glow p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-3">
        <Info className="w-4 h-4 text-primary-deep" />
        <h3 className="font-bold text-primary-deep">How to read this dashboard</h3>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {ROWS.map(({ Icon, title, body }) => (
          <div key={title} className="rounded-xl bg-sand/40 border border-[rgba(6,64,43,0.08)] p-3">
            <div className="flex items-center gap-2 text-sm font-bold text-textDark">
              <Icon className="w-3.5 h-3.5 text-primary-deep" /> {title}
            </div>
            <div className="text-xs text-textMuted mt-1 leading-relaxed">{body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
