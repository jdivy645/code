import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CHART_COLORS } from '../../utils/constants.js';

export default function TrendChart({ data }) {
  return (
    <div className="card-glow p-5">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-bold text-primary-deep">Monthly Carbon Trend</h3>
          <p className="text-xs text-textMuted">Vehicle carbon and electricity saved over time (kg)</p>
        </div>
      </div>
      <div className="h-72">
        {(!data || data.length === 0) ? (
          <EmptyChart message="No time series data yet." />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gradV" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_COLORS.green} stopOpacity={0.5} />
                  <stop offset="95%" stopColor={CHART_COLORS.green} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradE" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_COLORS.amber} stopOpacity={0.5} />
                  <stop offset="95%" stopColor={CHART_COLORS.amber} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(6,64,43,0.06)" />
              <XAxis dataKey="date" stroke={CHART_COLORS.muted} fontSize={12} />
              <YAxis stroke={CHART_COLORS.muted} fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 12, borderColor: 'rgba(6,64,43,0.15)' }} />
              <Legend />
              <Area type="monotone" dataKey="vehicleKg" name="Vehicle kg" stroke={CHART_COLORS.green} strokeWidth={2} fill="url(#gradV)" />
              <Area type="monotone" dataKey="electricityKg" name="Electricity kg" stroke={CHART_COLORS.amber} strokeWidth={2} fill="url(#gradE)" />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

function EmptyChart({ message }) {
  return (
    <div className="h-full flex items-center justify-center text-sm text-textMuted">{message}</div>
  );
}
