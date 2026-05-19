import { Link } from 'react-router-dom';
import { Trophy, MapPin, Users } from 'lucide-react';
import { formatKg } from '../../utils/formatters.js';
import BadgePill from './BadgePill.jsx';

export default function CurrentUserRankCard({ me }) {
  if (!me) {
    return (
      <div className="card-glow p-5 sm:p-6 bg-gradient-to-br from-sand/60 to-sage/20">
        <div className="flex items-center gap-2 mb-2">
          <Trophy className="w-4 h-4 text-primary-deep" />
          <span className="text-[10px] uppercase tracking-wider font-bold text-textMuted">
            Your rank
          </span>
        </div>
        <h3 className="font-extrabold text-primary-deep text-lg">You haven't joined the board yet</h3>
        <p className="text-sm text-textMuted mt-1">
          Submit an electricity saving record on the calculator to appear on the leaderboard.
        </p>
        <Link to="/calculator" className="btn-primary mt-4">Open Calculator</Link>
      </div>
    );
  }

  const displayName = me.displayName || `Green Citizen #${me.participantCode.slice(-4)}`;

  return (
    <div className="card-glow p-5 sm:p-6 relative overflow-hidden bg-gradient-to-br from-sage/30 via-cream to-sand/30 ring-1 ring-primary/20">
      <div aria-hidden="true" className="pointer-events-none absolute -top-12 -right-10 w-44 h-44 rounded-full bg-sage/40 blur-2xl" />

      <div className="relative flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-primary-deep" />
          <span className="text-[10px] uppercase tracking-wider font-bold text-textMuted">
            Your rank
          </span>
        </div>
        <BadgePill level={me.badgeLevel} size="lg" />
      </div>

      <div className="relative mt-2 flex items-baseline gap-3 flex-wrap">
        <div className="text-5xl font-extrabold text-primary-deep leading-none">
          #{me.overallRank}
        </div>
        <div className="text-sm text-textMuted">
          of <strong className="text-textDark">{me.overallTotal?.toLocaleString() ?? '—'}</strong> participants in Rajasthan
        </div>
      </div>

      <div className="relative mt-3">
        <div className="font-bold text-textDark">{displayName}</div>
        <div className="text-xs text-textMuted flex items-center gap-3 mt-0.5">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3 h-3" /> {me.district}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="w-3 h-3" /> {me.userCategory}
          </span>
          <span>District rank: <strong>#{me.districtRank}</strong></span>
        </div>
      </div>

      <div className="relative mt-4 grid grid-cols-3 gap-3 text-sm">
        <Stat label="Carbon saved" value={`${formatKg(me.totalCarbonSavedKg)} kg`} highlight />
        <Stat label="Eco score" value={me.ecoScore.toLocaleString()} />
        <Stat label="Entries" value={me.totalEntries} />
      </div>
    </div>
  );
}

function Stat({ label, value, highlight = false }) {
  return (
    <div className="rounded-xl bg-cream/90 border border-[rgba(6,64,43,0.08)] px-3 py-2">
      <div className="text-[10px] uppercase tracking-wide text-textMuted font-bold">{label}</div>
      <div className={`font-extrabold ${highlight ? 'text-primary-deep' : 'text-textDark'}`}>{value}</div>
    </div>
  );
}
