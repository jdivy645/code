import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, ArrowRight } from 'lucide-react';
import { fetchLeaderboard } from '../../api/leaderboardApi.js';
import { formatKg } from '../../utils/formatters.js';
import BadgePill from '../leaderboard/BadgePill.jsx';

function nameFor(item) {
  if (item.displayName) return item.displayName;
  return `Green Citizen #${item.participantCode.slice(-4)}`;
}

export default function LeaderboardPreview() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchLeaderboard({ sort: 'carbonSaved', limit: 5, page: 1 })
      .then((d) => { if (!cancelled) setItems(d.items || []); })
      .catch(() => { /* leaderboard preview is best-effort */ })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="card-glow p-5 sm:p-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-primary-deep" />
          <h3 className="font-bold text-primary-deep">Top Green Contributors</h3>
        </div>
        <Link to="/leaderboard" className="text-xs font-semibold text-primary-deep inline-flex items-center gap-1 hover:underline">
          View full <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {loading ? (
        <div className="text-sm text-textMuted">Loading…</div>
      ) : items.length === 0 ? (
        <div className="text-sm text-textMuted">
          No contributors yet. Submit an electricity calculation to be the first on the board.
        </div>
      ) : (
        <ol className="space-y-2">
          {items.map((item) => (
            <li
              key={item.participantCode}
              className="flex items-center gap-3 rounded-xl bg-sand/30 border border-[rgba(6,64,43,0.06)] px-3 py-2"
            >
              <span className="text-xs font-bold text-textMuted w-6">#{item.rank}</span>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-textDark truncate">{nameFor(item)}</div>
                <div className="text-[11px] text-textMuted truncate">
                  {item.district} · {item.userCategory}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-sm font-extrabold text-primary-deep">
                  {formatKg(item.totalCarbonSavedKg)} kg
                </div>
                <BadgePill level={item.badgeLevel} />
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
