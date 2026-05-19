import { Car, Zap } from 'lucide-react';
import { formatDate, formatKg } from '../../utils/formatters.js';

export default function RecentActivity({ items }) {
  return (
    <div className="card-glow p-5">
      <h3 className="font-bold text-primary-deep">Recent Anonymous Activity</h3>
      <p className="text-xs text-textMuted mb-3">Latest submissions, no personal information.</p>
      {(!items || items.length === 0) ? (
        <div className="py-10 text-center text-sm text-textMuted">
          No recent activity yet.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-textMuted">
                <th className="py-2 pr-2 font-semibold">Type</th>
                <th className="py-2 pr-2 font-semibold">District</th>
                <th className="py-2 pr-2 font-semibold">Result</th>
                <th className="py-2 pr-2 font-semibold">When</th>
              </tr>
            </thead>
            <tbody>
              {items.map((r) => (
                <tr key={r._id || `${r.createdAt}-${r.resultKg}`} className="border-t border-[rgba(6,64,43,0.06)]">
                  <td className="py-2 pr-2">
                    <span className="inline-flex items-center gap-1 font-semibold text-textDark capitalize">
                      {r.calculatorType === 'vehicle'
                        ? <Car className="w-4 h-4 text-primary-deep" />
                        : <Zap className="w-4 h-4 text-warningAmber" />}
                      {r.calculatorType}
                    </span>
                  </td>
                  <td className="py-2 pr-2 text-textDark">{r.district || 'Not specified'}</td>
                  <td className="py-2 pr-2 font-semibold text-primary-deep">{formatKg(r.resultKg)} kg</td>
                  <td className="py-2 pr-2 text-textMuted">{formatDate(r.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
