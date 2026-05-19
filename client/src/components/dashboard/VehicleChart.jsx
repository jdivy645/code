import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
import { CHART_COLORS } from '../../utils/constants.js';

export default function VehicleChart({ title, subtitle, data }) {
  return (
    <div className="card-glow p-5">
      <h3 className="font-bold text-primary-deep">{title}</h3>
      {subtitle && <p className="text-xs text-textMuted">{subtitle}</p>}
      <div className="h-64 mt-2">
        {(!data || data.length === 0) ? (
          <div className="h-full flex items-center justify-center text-sm text-textMuted">No data yet.</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(6,64,43,0.06)" />
              <XAxis dataKey="name" stroke={CHART_COLORS.muted} fontSize={12} />
              <YAxis stroke={CHART_COLORS.muted} fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 12, borderColor: 'rgba(6,64,43,0.15)' }} />
              <Bar dataKey="value" fill={CHART_COLORS.green} radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
