import { formatKg, formatNumber } from '../../utils/formatters.js';

export default function DistrictTable({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="card-glow p-8 text-center text-textMuted">
        No district data yet for the selected filter.
      </div>
    );
  }

  return (
    <div className="card-glow overflow-hidden">
      <div className="px-5 pt-5">
        <h3 className="font-bold text-primary-deep">District Ranking</h3>
        <p className="text-xs text-textMuted">Top districts by total carbon value (saved + emitted).</p>
      </div>
      <div className="overflow-x-auto mt-3">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-sand/60 text-textMuted text-[11px] uppercase tracking-wider">
              <th className="text-left font-bold px-4 py-3 w-12">Rank</th>
              <th className="text-left font-bold px-4 py-3">District</th>
              <th className="text-right font-bold px-4 py-3">Records</th>
              <th className="text-right font-bold px-4 py-3">Total kg</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={row.district} className="border-t border-[rgba(6,64,43,0.06)] hover:bg-sand/30">
                <td className="px-4 py-3 text-textMuted font-bold">#{idx + 1}</td>
                <td className="px-4 py-3 font-bold text-textDark">{row.district}</td>
                <td className="px-4 py-3 text-right text-textDark">{formatNumber(row.submissions)}</td>
                <td className="px-4 py-3 text-right text-primary-deep font-bold">
                  {formatKg(row.totalKg)} kg
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
