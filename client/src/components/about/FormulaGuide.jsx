import { Bike, Car, Zap } from 'lucide-react';

const cards = [
  {
    icon: Bike,
    title: 'Two Wheeler · Petrol',
    formula: 'Carbon kg = (Kilometers travelled / 35) × 2.31',
  },
  {
    icon: Car,
    title: 'Four Wheeler · Petrol',
    formula: 'Carbon kg = (Kilometers travelled / 13) × 2.31',
  },
  {
    icon: Car,
    title: 'Four Wheeler · Diesel',
    formula: 'Carbon kg = (Kilometers travelled / 15) × 2.68',
  },
  {
    icon: Zap,
    title: 'Electricity Carbon Saved',
    formula: 'Carbon saved kg = Monthly units × Zero-use hours × 0.001134',
  },
];

export default function FormulaGuide() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-primary-deep mb-2">Formulas used</h2>
      <p className="text-textMuted mb-5">
        The app uses the formulas provided in the project requirement. Results are rounded to two
        decimal places and shown in kilograms.
      </p>
      <div className="grid sm:grid-cols-2 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.title} className="card p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="kpi-icon bg-sage/60"><Icon className="w-5 h-5" /></div>
                <h3 className="font-bold text-textDark">{c.title}</h3>
              </div>
              <code className="block text-sm bg-sand/60 rounded-md px-3 py-2">{c.formula}</code>
            </div>
          );
        })}
      </div>
    </div>
  );
}
