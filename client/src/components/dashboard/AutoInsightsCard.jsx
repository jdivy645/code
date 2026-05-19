import { Sparkles, TrendingUp, MapPin, Users, Fuel, Zap } from 'lucide-react';
import { formatKg } from '../../utils/formatters.js';

// Derive simple human-readable observations from the dashboard data so the
// numbers stop feeling abstract. Insights are computed client-side so they
// auto-adjust when filters change.
function buildInsights(summary, charts) {
  if (!summary) return [];
  const out = [];

  if (summary.topDistrict) {
    out.push({
      Icon: MapPin,
      text: (
        <>
          <strong>{summary.topDistrict}</strong> is leading with{' '}
          <strong>{formatKg(summary.topDistrictSavedKg)} kg</strong> CO₂ saved.
        </>
      ),
    });
  }

  const calcType = charts?.calculatorTypeDistribution || [];
  const total = calcType.reduce((s, r) => s + r.value, 0);
  const elec = calcType.find((r) => r.name === 'Electricity')?.value || 0;
  if (total > 0) {
    const pct = Math.round((elec / total) * 100);
    out.push({
      Icon: Zap,
      text: (
        <>
          Electricity calculations make up <strong>{pct}%</strong> of all records this period.
        </>
      ),
    });
  }

  const fuel = charts?.fuelTypeDistribution || [];
  const top = [...fuel].sort((a, b) => b.value - a.value)[0];
  if (top) {
    out.push({
      Icon: Fuel,
      text: (
        <>
          <strong>{top.name}</strong> is the most common fuel type in submitted vehicle trips.
        </>
      ),
    });
  }

  const veh = charts?.vehicleTypeDistribution || [];
  const topV = [...veh].sort((a, b) => b.value - a.value)[0];
  if (topV) {
    out.push({
      Icon: Users,
      text: (
        <>
          <strong>{topV.name}</strong> is the most commonly calculated vehicle category.
        </>
      ),
    });
  }

  const ts = charts?.timeSeries || [];
  if (ts.length >= 2) {
    const last = ts[ts.length - 1];
    const prev = ts[ts.length - 2];
    const delta = (last.electricityKg || 0) - (prev.electricityKg || 0);
    if (delta !== 0) {
      const sign = delta > 0 ? 'increased' : 'decreased';
      out.push({
        Icon: TrendingUp,
        text: (
          <>
            Carbon saved <strong>{sign}</strong> by{' '}
            <strong>{formatKg(Math.abs(delta))} kg</strong> compared to the previous period.
          </>
        ),
      });
    }
  }

  return out;
}

export default function AutoInsightsCard({ summary, charts }) {
  const insights = buildInsights(summary, charts);
  if (insights.length === 0) return null;

  return (
    <div className="card-glow p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-primary-deep" />
        <h3 className="font-bold text-primary-deep">Key Insights</h3>
      </div>
      <ul className="space-y-2.5">
        {insights.map((it, i) => {
          const Icon = it.Icon;
          return (
            <li key={i} className="flex items-start gap-2.5 text-sm text-textDark">
              <span className="mt-0.5 w-7 h-7 rounded-full bg-sage/50 flex items-center justify-center shrink-0">
                <Icon className="w-3.5 h-3.5 text-primary-deep" />
              </span>
              <span>{it.text}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
