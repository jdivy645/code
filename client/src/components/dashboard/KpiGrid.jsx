import StatCard from '../common/StatCard.jsx';
import { Activity, Car, Zap, Leaf, Gauge, Trophy } from 'lucide-react';
import { formatKg, formatNumber } from '../../utils/formatters.js';
import { SkeletonCard } from '../common/LoadingSkeleton.jsx';

export default function KpiGrid({ summary, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }
  if (!summary) return null;

  const items = [
    { icon: Activity, label: 'Total Submissions', value: formatNumber(summary.totalSubmissions) },
    { icon: Car, label: 'Total Vehicle Carbon', value: formatKg(summary.totalVehicleCarbonKg), suffix: 'kg' },
    { icon: Zap, label: 'Total Electricity Saved', value: formatKg(summary.totalElectricitySavedKg), suffix: 'kg' },
    { icon: Leaf, label: 'Total Carbon Value', value: formatKg(summary.totalCarbonValueKg), suffix: 'kg' },
    { icon: Gauge, label: 'Average Result', value: formatKg(summary.averageResultKg), suffix: 'kg' },
    { icon: Trophy, label: 'Most Used Calculator', value: summary.mostUsedCalculatorType === 'vehicle' ? 'Vehicle' : 'Electricity' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((it) => (
        <StatCard key={it.label} icon={it.icon} label={it.label} value={it.value} suffix={it.suffix} />
      ))}
    </div>
  );
}
