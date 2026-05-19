import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, BarChart3 } from 'lucide-react';
import DashboardFilters from '../components/dashboard/DashboardFilters.jsx';
import DashboardTabs from '../components/dashboard/DashboardTabs.jsx';
import KpiGrid from '../components/dashboard/KpiGrid.jsx';
import TrendChart from '../components/dashboard/TrendChart.jsx';
import DistributionChart from '../components/dashboard/DistributionChart.jsx';
import VehicleChart from '../components/dashboard/VehicleChart.jsx';
import DistrictChart from '../components/dashboard/DistrictChart.jsx';
import DistrictTable from '../components/dashboard/DistrictTable.jsx';
import RecentActivity from '../components/dashboard/RecentActivity.jsx';
import ExplanationCard from '../components/dashboard/ExplanationCard.jsx';
import AutoInsightsCard from '../components/dashboard/AutoInsightsCard.jsx';
import LeaderboardPreview from '../components/dashboard/LeaderboardPreview.jsx';
import { SkeletonChart } from '../components/common/LoadingSkeleton.jsx';
import { fetchSummary, fetchCharts, fetchRecent } from '../api/dashboardApi.js';

export default function Dashboard() {
  const [filters, setFilters] = useState({ from: '', to: '', district: '', type: '' });
  const [tab, setTab] = useState('overview');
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
        if (err.code === 'DB_UNAVAILABLE') {
          setError({
            title: 'Database is offline.',
            body: 'The backend is up, but it cannot reach MongoDB. Check MONGODB_URI in your hosting environment and MongoDB Atlas Network Access (allow 0.0.0.0/0).',
          });
        } else if (!err.status) {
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
          Green Impact Dashboard
        </h1>
        <p className="mt-2 text-textMuted">
          Real-time public insights from Rajasthan Carbon Mitra calculations.
        </p>
      </div>

      <div className="mb-4">
        <DashboardFilters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters({ from: '', to: '', district: '', type: '' })}
        />
      </div>

      <div className="mb-6">
        <DashboardTabs active={tab} onChange={setTab} />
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
          {tab === 'overview' && (
            <OverviewTab
              summary={summary}
              charts={charts}
              recent={recent}
              loading={loading}
            />
          )}
          {tab === 'fuel' && (
            <FuelTab summary={summary} charts={charts} loading={loading} />
          )}
          {tab === 'electricity' && (
            <ElectricityTab summary={summary} charts={charts} loading={loading} />
          )}
          {tab === 'districts' && (
            <DistrictsTab charts={charts} loading={loading} />
          )}
        </>
      )}
    </section>
  );
}

function OverviewTab({ summary, charts, recent, loading }) {
  return (
    <>
      <KpiGrid summary={summary} loading={loading} />

      <div className="mt-6">
        {loading ? <SkeletonChart /> : <TrendChart data={charts?.timeSeries || []} />}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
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

          <div className="grid lg:grid-cols-2 gap-6">
            {loading ? <SkeletonChart /> : (
              <DistributionChart
                title="Fuel Type Usage"
                subtitle="Petrol vs Diesel"
                data={charts?.fuelTypeDistribution || []}
              />
            )}
            {loading ? <SkeletonChart /> : <DistrictChart data={charts?.districtWiseTotals || []} />}
          </div>

          <RecentActivity items={recent} />
        </div>

        <div className="space-y-6">
          <AutoInsightsCard summary={summary} charts={charts} />
          <LeaderboardPreview />
          <ExplanationCard />
        </div>
      </div>
    </>
  );
}

function FuelTab({ summary, charts, loading }) {
  // Surface vehicle-only KPIs from the existing summary payload.
  const vehicleKpis = summary && {
    ...summary,
    // Visually emphasise vehicle metrics on this tab by zeroing the saved values
    // — we don't want to imply electricity savings are part of fuel analysis.
    totalElectricitySavedKg: 0,
    netGreenImpactKg: -(summary.totalVehicleCarbonKg || 0),
    averageSavedPerEntry: 0,
  };

  return (
    <>
      <KpiGrid summary={vehicleKpis} loading={loading} />

      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        {loading ? <SkeletonChart /> : (
          <DistributionChart
            title="Petrol vs Diesel Emission"
            subtitle="Share of submitted vehicle trips by fuel type"
            data={charts?.fuelTypeDistribution || []}
          />
        )}
        {loading ? <SkeletonChart /> : (
          <VehicleChart
            title="2-Wheeler vs 4-Wheeler"
            subtitle="Number of submitted trips per vehicle category"
            data={charts?.vehicleTypeDistribution || []}
          />
        )}
      </div>

      <div className="mt-6">
        {loading ? <SkeletonChart /> : <TrendChart data={charts?.timeSeries || []} />}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        <AutoInsightsCard summary={summary} charts={charts} />
        <FuelInsightsCard />
      </div>
    </>
  );
}

function ElectricityTab({ summary, charts, loading }) {
  const electricityKpis = summary && {
    ...summary,
    totalVehicleCarbonKg: 0,
    netGreenImpactKg: summary.totalElectricitySavedKg || 0,
    averageVehiclePerTrip: 0,
  };

  return (
    <>
      <KpiGrid summary={electricityKpis} loading={loading} />

      <div className="mt-6">
        {loading ? <SkeletonChart /> : <TrendChart data={charts?.timeSeries || []} />}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        {loading ? <SkeletonChart /> : <DistrictChart data={charts?.districtWiseTotals || []} />}
        {loading ? <SkeletonChart /> : (
          <DistributionChart
            title="Calculator Type Distribution"
            subtitle="Share of records from electricity vs vehicle"
            data={charts?.calculatorTypeDistribution || []}
          />
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        <AutoInsightsCard summary={summary} charts={charts} />
        <ElectricityInsightsCard />
      </div>
    </>
  );
}

function DistrictsTab({ charts, loading }) {
  const data = charts?.districtWiseTotals || [];
  return (
    <>
      <div className="grid lg:grid-cols-2 gap-6">
        {loading ? <SkeletonChart /> : <DistrictChart data={data} />}
        {loading ? <SkeletonChart /> : <DistrictTable data={data} />}
      </div>
      <div className="mt-6">
        <ExplanationCard />
      </div>
    </>
  );
}

function FuelInsightsCard() {
  return (
    <div className="card-glow p-5 sm:p-6">
      <h3 className="font-bold text-primary-deep mb-2">About fuel emissions</h3>
      <ul className="text-sm text-textMuted space-y-2 list-disc list-inside">
        <li>Diesel has a higher emission factor per litre (2.68) than petrol (2.31), but diesel vehicles typically travel further per litre.</li>
        <li>2-wheelers usually emit less per kilometre than 4-wheelers in this calculator.</li>
        <li>Reducing unnecessary trips is the single most direct way to lower your carbon footprint.</li>
      </ul>
    </div>
  );
}

function ElectricityInsightsCard() {
  return (
    <div className="card-glow p-5 sm:p-6">
      <h3 className="font-bold text-primary-deep mb-2">About electricity savings</h3>
      <ul className="text-sm text-textMuted space-y-2 list-disc list-inside">
        <li>Higher zero-use hours increase the calculated carbon saving linearly.</li>
        <li>Factories and offices often save the most by planning zero-use windows during non-working periods.</li>
        <li>Regular small reductions add up — daily habits matter more than one-off effort.</li>
      </ul>
    </div>
  );
}
