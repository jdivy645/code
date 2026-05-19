import StatCard from '../common/StatCard.jsx';
import { Activity, Car, Zap, Leaf, Gauge, Trophy, MapPin, Globe2 } from 'lucide-react';
import { formatKg, formatNumber } from '../../utils/formatters.js';
import { SkeletonCard } from '../common/LoadingSkeleton.jsx';

export default function KpiGrid({ summary, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }
  if (!summary) return null;

  const net = Number(summary.netGreenImpactKg) || 0;
  const netPositive = net >= 0;

  const items = [
    {
      icon: Activity,
      label: 'Total Calculations',
      value: formatNumber(summary.totalSubmissions),
      hint: 'Vehicle + electricity records',
    },
    {
      icon: Zap,
      label: 'Total Carbon Saved',
      value: formatKg(summary.totalElectricitySavedKg),
      suffix: 'kg',
      hint: 'From electricity zero-use',
    },
    {
      icon: Car,
      label: 'Total Vehicle Emission',
      value: formatKg(summary.totalVehicleCarbonKg),
      suffix: 'kg',
      hint: 'From petrol & diesel travel',
    },
    {
      icon: Leaf,
      label: 'Net Green Impact',
      value: `${netPositive ? '+' : ''}${formatKg(net)}`,
      suffix: 'kg',
      hint: 'Saved minus emitted',
      tone: netPositive ? 'good' : 'warn',
    },
    {
      icon: Globe2,
      label: 'Active Districts',
      value: formatNumber(summary.activeDistricts || 0),
      hint: 'Districts with at least 1 record',
    },
    {
      icon: MapPin,
      label: 'Top District',
      value: summary.topDistrict || '—',
      hint: summary.topDistrict
        ? `${formatKg(summary.topDistrictSavedKg)} kg saved`
        : 'No data yet',
    },
    {
      icon: Gauge,
      label: 'Avg Saved / Entry',
      value: formatKg(summary.averageSavedPerEntry || 0),
      suffix: 'kg',
      hint: 'Per electricity submission',
    },
    {
      icon: Trophy,
      label: 'Avg Emission / Trip',
      value: formatKg(summary.averageVehiclePerTrip || 0),
      suffix: 'kg',
      hint: 'Per vehicle submission',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((it) => (
        <StatCard
          key={it.label}
          icon={it.icon}
          label={it.label}
          value={it.value}
          suffix={it.suffix}
          hint={it.hint}
          tone={it.tone}
        />
      ))}
    </div>
  );
}
