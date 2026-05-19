import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, BarChart3 } from 'lucide-react';
import DashboardFilters from '../components/dashboard/DashboardFilters.jsx';
import KpiGrid from '../components/dashboard/KpiGrid.jsx';
import TrendChart from '../components/dashboard/TrendChart.jsx';
import DistributionChart from '../components/dashboard/DistributionChart.jsx';
import VehicleChart from '../components/dashboard/VehicleChart.jsx';
import DistrictChart from '../components/dashboard/DistrictChart.jsx';
import RecentActivity from '../components/dashboard/RecentActivity.jsx';
import { SkeletonChart } from '../components/common/LoadingSkeleton.jsx';
import { fetchSummary, fetchCharts, fetchRecent } from '../api/dashboardApi.js';

export default function Dashboard() {
  const [filters, setFilters] = useState({ from: '', to: '', district: '', type: '' });
  const [summary, setSummary] = useState(null);
  const [charts, setCharts] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    Promise.all([
      fetchSummary(filters),
      fetchCharts(filters),
      fetchRecent(10),
    ])
      .then(([s, c, r]) => {
        if (cancelled) return;
        setSummary(s);
        setCharts(c);
        setRecent(r);
      })
      .catch((err) => {
        if (cancelled) return;
        // API-reachable but DB unavailable → backend returned DB_UNAVAILABLE (503)
        if (err.code === 'DB_UNAVAILABLE') {
          setError({
            title: 'Database is offline.',
            body: 'The backend is up, but it cannot reach MongoDB. Check MONGODB_URI in your hosting environment and MongoDB Atlas Network Access (allow 0.0.0.0/0).',
          });
        } else if (!err.status) {
          // No HTTP response at all → network / wrong URL / CORS / API not deployed
          setError({
            title: 'Backend API is not reachable.',
            body: 'The frontend could not reach the API. Check VITE_API_BASE_URL (or the deployed backend URL) and that the API is running.',
          });
        } else {
          setError({
            title: 'Could not load dashboard.',
            body: err.message || 'Failed to load dashboard data.',
          });
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [filters.from, filters.to, filters.district, filters.type]);

  const isEmpty = !loading && summary && summary.totalSubmissions === 0;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="mb-6">
        <div className="pill-green mb-3">Public Dashboard</div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-primary-deep tracking-tight">
          Public Carbon Impact Dashboard
        </h1>
        <p className="mt-2 text-textMuted">
          Anonymous calculation insights from Rajasthan citizens.
        </p>
      </div>

      <div className="mb-6">
        <DashboardFilters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters({ from: '', to: '', district: '', type: '' })}
        />
      </div>

      {error && (
        <div className="mb-6 flex items-start gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          <AlertCircle className="w-4 h-4 mt-0.5" />
          <div>
            <div className="font-semibold">{error.title}</div>
            <div>{error.body}</div>
          </div>
        </div>
      )}

      {isEmpty ? (
        <div className="card-glow p-10 text-center">
          <BarChart3 className="w-10 h-10 mx-auto text-primary-deep mb-3" />
          <h2 className="text-xl font-bold text-primary-deep">No public calculations yet</h2>
          <p className="text-textMuted mt-1">Be the first to calculate your carbon impact.</p>
          <Link to="/calculator" className="btn-primary mt-5">Start Calculating</Link>
        </div>
      ) : (
        <>
          <KpiGrid summary={summary} loading={loading} />

          <div className="mt-6">
            {loading ? <SkeletonChart /> : <TrendChart data={charts?.timeSeries || []} />}
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            {loading ? <SkeletonChart /> : (
              <DistributionChart
                title="Calculator Type Distribution"
                subtitle="Vehicle vs Electricity"
                data={charts?.calculatorTypeDistribution || []}
              />
            )}
            {loading ? <SkeletonChart /> : (
              <VehicleChart
                title="Vehicle Type Usage"
                subtitle="Two Wheeler vs Four Wheeler"
                data={charts?.vehicleTypeDistribution || []}
              />
            )}
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            {loading ? <SkeletonChart /> : (
              <DistributionChart
                title="Fuel Type Usage"
                subtitle="Petrol vs Diesel"
                data={charts?.fuelTypeDistribution || []}
              />
            )}
            {loading ? <SkeletonChart /> : <DistrictChart data={charts?.districtWiseTotals || []} />}
          </div>

          <div className="mt-6">
            <RecentActivity items={recent} />
          </div>
        </>
      )}
    </section>
  );
}
