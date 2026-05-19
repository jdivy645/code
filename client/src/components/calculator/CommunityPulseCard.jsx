import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, TrendingUp, BarChart3 } from 'lucide-react';
import { fetchSummary } from '../../api/dashboardApi.js';
import { formatKg, formatNumber } from '../../utils/formatters.js';

export default function CommunityPulseCard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchSummary()
      .then((s) => {
        if (!cancelled) setData(s);
      })
      .catch(() => {
        if (!cancelled) setData(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const total = data?.totalSubmissions ?? 0;
  const totalKg = data?.totalCarbonValueKg ?? 0;

  return (
    <div className="card-glow p-6 relative overflow-hidden bg-gradient-to-br from-primary-deep to-primary-dark text-cream">
      <div aria-hidden="true" className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-warningAmber/20 blur-2xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-sage/20 blur-2xl" />

      <div className="relative flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cream/15 backdrop-blur-sm text-[10px] uppercase tracking-wider font-bold">
          <TrendingUp className="w-3 h-3" /> Live community
        </span>
      </div>

      <div className="relative mt-4 grid grid-cols-2 gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-wider font-bold text-cream/70 flex items-center gap-1">
            <Users className="w-3 h-3" /> Citizens calculated
          </div>
          <div className="text-3xl font-extrabold mt-1 tracking-tight">
            {loading ? '—' : formatNumber(total)}
          </div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider font-bold text-cream/70 flex items-center gap-1">
            <BarChart3 className="w-3 h-3" /> Tracked carbon
          </div>
          <div className="text-3xl font-extrabold mt-1 tracking-tight">
            {loading ? '—' : formatKg(totalKg)}
            <span className="text-sm font-bold text-cream/70 ml-1">kg</span>
          </div>
        </div>
      </div>

      <p className="relative mt-4 text-sm text-cream/80 leading-relaxed">
        Every calculation you submit becomes part of Rajasthan's public awareness dashboard — anonymously.
      </p>

      <Link
        to="/dashboard"
        className="relative mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream text-primary-deep font-semibold text-sm hover:bg-sand transition-colors"
      >
        Explore the dashboard <BarChart3 className="w-4 h-4" />
      </Link>
    </div>
  );
}
