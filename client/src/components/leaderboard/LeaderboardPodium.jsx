import { Crown, Medal, Award } from 'lucide-react';
import { formatKg } from '../../utils/formatters.js';
import BadgePill from './BadgePill.jsx';

function nameFor(item) {
  if (item.displayName) return item.displayName;
  return `Green Citizen #${item.participantCode.slice(-4)}`;
}

// Renders in display order: 2nd (left, shorter), 1st (center, tallest), 3rd (right).
// Pass top in rank order [1, 2, 3] — we'll reorder internally.
export default function LeaderboardPodium({ top }) {
  if (!top || top.length === 0) return null;

  const first = top[0];
  const second = top[1];
  const third = top[2];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-end">
      {second ? (
        <PodiumCard
          item={second}
          rank={2}
          accent="from-slate-200/60 to-cream"
          ringColor="ring-slate-400"
          icon={<Medal className="w-5 h-5 text-slate-500" />}
          height="md:translate-y-3"
        />
      ) : <div className="hidden md:block" />}

      {first ? (
        <PodiumCard
          item={first}
          rank={1}
          accent="from-amber-100 to-cream"
          ringColor="ring-amber-500"
          icon={<Crown className="w-6 h-6 text-amber-500" />}
          height=""
          highlight
        />
      ) : <div />}

      {third ? (
        <PodiumCard
          item={third}
          rank={3}
          accent="from-orange-100/60 to-cream"
          ringColor="ring-orange-500"
          icon={<Award className="w-5 h-5 text-orange-500" />}
          height="md:translate-y-3"
        />
      ) : <div className="hidden md:block" />}
    </div>
  );
}

function PodiumCard({ item, rank, accent, ringColor, icon, height, highlight = false }) {
  return (
    <div
      className={`card-glow p-5 sm:p-6 relative overflow-hidden bg-gradient-to-br ${accent} ring-2 ${ringColor} ${height} ${highlight ? 'shadow-lg scale-[1.02]' : ''}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-cream/60 blur-2xl" />

      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-xs uppercase tracking-wider font-bold text-textMuted">
            Rank #{rank}
          </span>
        </div>
        <BadgePill level={item.badgeLevel} />
      </div>

      <div className="relative mt-3">
        <div className={`font-extrabold tracking-tight text-primary-deep ${highlight ? 'text-2xl' : 'text-xl'}`}>
          {nameFor(item)}
        </div>
        <div className="text-xs text-textMuted">
          {item.district} · {item.userCategory}
        </div>
      </div>

      <div className="relative mt-4 grid grid-cols-2 gap-3">
        <div>
          <div className="text-[10px] uppercase tracking-wide text-textMuted font-bold">Carbon saved</div>
          <div className="text-lg font-extrabold text-primary-deep">{formatKg(item.totalCarbonSavedKg)} kg</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wide text-textMuted font-bold">Eco score</div>
          <div className="text-lg font-extrabold text-textDark">{item.ecoScore.toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
}
