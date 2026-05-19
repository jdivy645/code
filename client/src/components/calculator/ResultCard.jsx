import { Link } from 'react-router-dom';
import { CheckCircle2, BarChart3, RefreshCw, Leaf, TreePine, Sparkles, Award, Trophy } from 'lucide-react';
import { formatKg } from '../../utils/formatters.js';
import { getBadgeStyle } from '../../utils/badge.js';
import GrowingTreeHeader from './GrowingTreeHeader.jsx';

export default function ResultCard({ result, isElectricity, savedToDb, onReset }) {
  if (!result) {
    return (
      <div className="card-glow p-5 sm:p-7 relative overflow-hidden bg-gradient-to-br from-sand/60 to-sage/20 border-sageBorder/40">
        <GrowingTreeHeader variant="empty" />

        <div aria-hidden="true" className="pointer-events-none absolute -bottom-12 -left-12 w-44 h-44 rounded-full bg-warningAmber/15 blur-2xl" />

        <div className="relative flex flex-col items-center text-center">
          <div className="kpi-icon mb-4 bg-cream animate-float-slow">
            <Leaf className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-primary-deep">
            Your result will appear here
          </h3>
          <p className="text-sm text-textMuted mt-1 max-w-xs">
            Fill in the form on the left and click Calculate to see your carbon value in kilograms.
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2 text-[10px] uppercase tracking-wide font-bold text-textMuted w-full">
            <div className="rounded-lg bg-cream/80 py-2 border border-[rgba(6,64,43,0.06)]">
              Step 1<br /><span className="normal-case font-semibold text-textDark">Choose</span>
            </div>
            <div className="rounded-lg bg-cream/80 py-2 border border-[rgba(6,64,43,0.06)]">
              Step 2<br /><span className="normal-case font-semibold text-textDark">Enter</span>
            </div>
            <div className="rounded-lg bg-cream/80 py-2 border border-[rgba(6,64,43,0.06)]">
              Step 3<br /><span className="normal-case font-semibold text-textDark">Result</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const label = isElectricity ? 'Estimated Carbon Saved' : 'Estimated Carbon Value';
  const accent = isElectricity
    ? 'from-successGreen/15 via-cream to-warningAmber/10'
    : 'from-sage/30 via-cream to-sand/40';

  // Equivalent: 21 kg CO2 ≈ 1 tree-month (rough illustrative)
  const trees = result.resultKg > 0 ? Math.max(1, Math.round(result.resultKg / 21)) : 0;

  return (
    <div className={`card-glow p-5 sm:p-7 relative overflow-hidden bg-gradient-to-br ${accent}`}>
      <GrowingTreeHeader variant={savedToDb ? 'saved' : 'result'} />

      <div aria-hidden="true" className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full bg-sage/40 blur-2xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-warningAmber/10 blur-2xl" />

      <div className="relative flex items-center justify-between">
        <span className="pill-green">
          <Sparkles className="w-3.5 h-3.5" /> Your result
        </span>
        {savedToDb && (
          <span className="pill bg-successGreen/15 text-successGreen">
            <CheckCircle2 className="w-3.5 h-3.5" /> Saved anonymously
          </span>
        )}
      </div>

      <div className="relative mt-4">
        <div className="text-xs uppercase tracking-wider text-textMuted font-bold">
          {label}
        </div>
        <div className="mt-1 flex items-baseline flex-wrap">
          <span className="text-6xl sm:text-7xl font-extrabold tracking-tight leading-none">
            <span className="shine-text">{formatKg(result.resultKg)}</span>
          </span>
          <span className="text-2xl text-textMuted font-bold ml-2">kg CO₂</span>
        </div>

        {trees > 0 && (
          <div className="mt-3 inline-flex items-center gap-2 text-sm text-textDark bg-cream/90 border border-[rgba(6,64,43,0.10)] rounded-full px-3 py-1.5 shadow-soft">
            <TreePine className="w-4 h-4 text-successGreen animate-float-fast" />
            <span>
              ≈ what <strong>{trees}</strong> mature tree{trees > 1 ? 's' : ''} absorb in a month
            </span>
          </div>
        )}
      </div>

      <div className="relative mt-5 grid grid-cols-2 gap-3 text-sm">
        {result.inputs.map((row) => (
          <div
            key={row.label}
            className="rounded-xl bg-cream/80 border border-[rgba(6,64,43,0.08)] px-3 py-2 backdrop-blur-sm"
          >
            <div className="text-[10px] uppercase tracking-wide text-textMuted font-bold">{row.label}</div>
            <div className="font-semibold text-textDark truncate">{row.value}</div>
          </div>
        ))}
      </div>

      <div className="relative mt-5">
        <div className="text-[10px] font-bold uppercase tracking-wider text-primary-deep mb-1">
          Formula used
        </div>
        <code className="block text-sm bg-primary-deep/95 text-cream border border-primary-dark rounded-lg px-3 py-2 font-mono shadow-soft">
          {result.formulaUsed}
        </code>
      </div>

      {result.participantSummary && (
        <ParticipantSummary summary={result.participantSummary} />
      )}

      <div className="relative mt-6 flex flex-wrap gap-3">
        <button onClick={onReset} className="btn-secondary">
          <RefreshCw className="w-4 h-4" /> Calculate Again
        </button>
        <Link to="/dashboard" className="btn-primary">
          <BarChart3 className="w-4 h-4" /> View Dashboard
        </Link>
      </div>
    </div>
  );
}

function ParticipantSummary({ summary }) {
  const style = getBadgeStyle(summary.badgeLevel);
  return (
    <div className="relative mt-5 rounded-2xl bg-cream/95 border border-[rgba(6,64,43,0.10)] p-4 shadow-soft">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-primary-deep" />
          <span className="text-[10px] uppercase tracking-wider font-bold text-textMuted">
            Your green profile
          </span>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ring-1 ${style.ring} ${style.text} ${style.bg}`}
          title={summary.badgeLevel}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
          {summary.badgeLevel}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
        <div>
          <div className="text-[10px] uppercase tracking-wide text-textMuted font-bold">Total saved</div>
          <div className="font-extrabold text-primary-deep">{formatKg(summary.totalCarbonSavedKg)} kg</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wide text-textMuted font-bold">Vehicle emission</div>
          <div className="font-extrabold text-textDark">{formatKg(summary.totalVehicleEmissionKg)} kg</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wide text-textMuted font-bold">Eco score</div>
          <div className="font-extrabold text-primary-deep flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5" />
            {summary.ecoScore.toLocaleString()}
          </div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wide text-textMuted font-bold">Entries</div>
          <div className="font-extrabold text-textDark">{summary.totalEntries}</div>
        </div>
      </div>

      <div className="mt-3 text-xs text-textMuted">
        Participant: <code className="font-mono text-[11px] text-textDark">{summary.participantCode}</code>
        {summary.certificateEligible ? (
          <span className="ml-2 text-successGreen font-semibold">
            • Eligible for {summary.certificateType} certificate
          </span>
        ) : (
          <span className="ml-2">
            • Submit an electricity record to unlock a certificate
          </span>
        )}
      </div>
    </div>
  );
}
