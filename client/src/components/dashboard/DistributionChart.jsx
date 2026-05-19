import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PIE_PALETTE } from '../../utils/constants.js';

export default function DistributionChart({ title, subtitle, data }) {
  return (
    <div className="card-glow p-5">
      <h3 className="font-bold text-primary-deep">{title}</h3>
      {subtitle && <p className="text-xs text-textMuted">{subtitle}</p>}
      <div className="h-64 mt-2">
        {(!data || data.length === 0) ? (
          <div className="h-full flex items-center justify-center text-sm text-textMuted">No data yet.</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                {data.map((_, i) => <Cell key={i} fill={PIE_PALETTE[i % PIE_PALETTE.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, borderColor: 'rgba(6,64,43,0.15)' }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
