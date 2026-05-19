import { CheckCircle2, Hourglass } from 'lucide-react';
import BadgePill from '../leaderboard/BadgePill.jsx';
import { formatKg } from '../../utils/formatters.js';

// Mirrors server/src/utils/badge.js getCertificateEligibility — keep in sync.
function eligibility(saved, entries) {
  const kg = Number(saved) || 0;
  if (kg >= 50) return { eligible: true, type: 'Green Achievement' };
  if (kg >= 1) return { eligible: true, type: 'Green Contribution' };
  if ((Number(entries) || 0) >= 1) return { eligible: true, type: 'Participation' };
  return { eligible: false, type: null };
}

export default function CertificateEligibilityCard({ me }) {
  if (!me) {
    return (
      <div className="card-glow p-5">
        <h3 className="font-bold text-primary-deep">Your eligibility</h3>
        <p className="text-sm text-textMuted mt-1">
          Submit a calculation to start your anonymous green-impact record.
        </p>
      </div>
    );
  }

  const cert = eligibility(me.totalCarbonSavedKg, me.totalEntries);
  const next = nextTier(me.totalCarbonSavedKg);

  return (
    <div className="card-glow p-5">
      <div className="flex items-center gap-2 mb-2">
        {cert.eligible ? (
          <CheckCircle2 className="w-4 h-4 text-success" />
        ) : (
          <Hourglass className="w-4 h-4 text-textMuted" />
        )}
        <h3 className="font-bold text-primary-deep">Your eligibility</h3>
      </div>

      <div className="text-sm text-textDark">
        {cert.eligible ? (
          <>
            Eligible for a <strong>{cert.type}</strong> certificate.
          </>
        ) : (
          <>Not eligible yet — add at least one calculation.</>
        )}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
        <div>
          <div className="text-textMuted">Carbon saved</div>
          <div className="text-textDark font-bold">{formatKg(me.totalCarbonSavedKg)} kg</div>
        </div>
        <div>
          <div className="text-textMuted">Entries</div>
          <div className="text-textDark font-bold">{me.totalEntries || 0}</div>
        </div>
        <div>
          <div className="text-textMuted">Badge</div>
          <BadgePill level={me.badgeLevel || 'Green Participant'} />
        </div>
        <div>
          <div className="text-textMuted">Eco Score</div>
          <div className="text-textDark font-bold">{me.ecoScore || 0}</div>
        </div>
      </div>

      {next && (
        <div className="mt-3 text-[11px] text-textMuted">
          {(next.remaining).toFixed(2)} kg more saved to reach <strong>{next.label}</strong>.
        </div>
      )}
    </div>
  );
}

function nextTier(saved) {
  const kg = Number(saved) || 0;
  const tiers = [
    { threshold: 1, label: 'Green Contribution' },
    { threshold: 50, label: 'Green Achievement' },
  ];
  const upcoming = tiers.find((t) => kg < t.threshold);
  if (!upcoming) return null;
  return { label: upcoming.label, remaining: upcoming.threshold - kg };
}
