import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Trophy } from 'lucide-react';
import LeaderboardFilters from '../components/leaderboard/LeaderboardFilters.jsx';
import LeaderboardPodium from '../components/leaderboard/LeaderboardPodium.jsx';
import LeaderboardTable from '../components/leaderboard/LeaderboardTable.jsx';
import CurrentUserRankCard from '../components/leaderboard/CurrentUserRankCard.jsx';
import { fetchLeaderboard, fetchMyRank } from '../api/leaderboardApi.js';
import { getParticipant } from '../utils/participant.js';

const DEFAULTS = { district: 'all', category: 'all', sort: 'carbonSaved', page: 1 };

export default function Leaderboard() {
  const [filters, setFilters] = useState(DEFAULTS);
  const [board, setBoard] = useState(null);
  const [me, setMe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const myCode = useMemo(() => getParticipant()?.participantCode || null, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    Promise.all([
      fetchLeaderboard(filters),
      myCode ? fetchMyRank(myCode).catch(() => null) : Promise.resolve(null),
    ])
      .then(([b, m]) => {
        if (cancelled) return;
        setBoard(b);
        setMe(m);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.code === 'DB_UNAVAILABLE') {
          setError({
            title: 'Database is offline.',
            body: 'Leaderboard data is unavailable until MongoDB is reachable.',
          });
        } else if (!err.status) {
          setError({
            title: 'Backend API is not reachable.',
            body: 'The leaderboard could not load. Check that the API is running.',
          });
        } else {
          setError({
            title: 'Could not load leaderboard.',
            body: err.message || 'Please try again.',
          });
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [filters.district, filters.category, filters.sort, filters.page, myCode]);

  const items = board?.items || [];
  const top = items.slice(0, 3);
  const rest = items.slice(3);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="mb-6">
        <div className="pill-green mb-3 inline-flex items-center gap-1.5">
          <Trophy className="w-3.5 h-3.5" /> Public Leaderboard
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-primary-deep tracking-tight">
          Green Leaderboard
        </h1>
        <p className="mt-2 text-textMuted">
          Recognizing citizens and groups contributing to carbon saving across Rajasthan. Ranked by total carbon saved.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        <div className="lg:col-span-2">
          <LeaderboardFilters
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters({ ...DEFAULTS })}
          />
        </div>
        <div>
          <CurrentUserRankCard me={me} />
        </div>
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

      {loading ? (
        <div className="card-glow p-10 text-center text-textMuted">Loading green impact data…</div>
      ) : items.length === 0 && !error ? (
        <div className="card-glow p-10 text-center">
          <Trophy className="w-10 h-10 mx-auto text-primary-deep mb-3" />
          <h2 className="text-xl font-bold text-primary-deep">No contributors yet</h2>
          <p className="text-textMuted mt-1">Be the first Green Contributor.</p>
        </div>
      ) : (
        <>
          {top.length > 0 && (
            <div className="mb-6">
              <LeaderboardPodium top={top} />
            </div>
          )}
          <LeaderboardTable items={rest.length > 0 ? rest : top} myCode={myCode} />

          {board?.pagination && board.pagination.totalPages > 1 && (
            <Pagination
              page={board.pagination.page}
              totalPages={board.pagination.totalPages}
              onPage={(p) => setFilters((f) => ({ ...f, page: p }))}
            />
          )}
        </>
      )}
    </section>
  );
}

function Pagination({ page, totalPages, onPage }) {
  return (
    <div className="mt-5 flex items-center justify-between text-sm">
      <button
        type="button"
        className="btn-secondary disabled:opacity-50"
        disabled={page <= 1}
        onClick={() => onPage(page - 1)}
      >
        Previous
      </button>
      <span className="text-textMuted">
        Page <strong className="text-textDark">{page}</strong> of {totalPages}
      </span>
      <button
        type="button"
        className="btn-secondary disabled:opacity-50"
        disabled={page >= totalPages}
        onClick={() => onPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
}
