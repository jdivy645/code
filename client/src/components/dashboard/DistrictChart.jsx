import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
import { CHART_COLORS } from '../../utils/constants.js';

export default function DistrictChart({ data }) {
  return (
    <div className="card-glow p-5">
      <h3 className="font-bold text-primary-deep">District-wise Carbon Value</h3>
      <p className="text-xs text-textMuted">Top districts by total carbon value (kg)</p>
      <div className="h-72 mt-3">
        {(!data || data.length === 0) ? (
          <div className="h-full flex items-center justify-center text-sm text-textMuted">No district data yet.</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ top: 6, right: 10, left: 20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(6,64,43,0.06)" />
              <XAxis type="number" stroke={CHART_COLORS.muted} fontSize={12} />
              <YAxis type="category" dataKey="district" stroke={CHART_COLORS.muted} width={110} fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 12, borderColor: 'rgba(6,64,43,0.15)' }} />
              <Bar dataKey="totalKg" name="Total kg" fill={CHART_COLORS.forest} radius={[0, 10, 10, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
