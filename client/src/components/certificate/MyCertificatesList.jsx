import { Download, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getCertificateDownloadUrl } from '../../api/certificateApi.js';
import { formatDate } from '../../utils/formatters.js';
import BadgePill from '../leaderboard/BadgePill.jsx';

export default function MyCertificatesList({ items, loading }) {
  if (loading) {
    return (
      <div className="card-glow p-5 text-sm text-textMuted">Loading your certificates…</div>
    );
  }

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="card-glow p-5">
      <h3 className="font-bold text-primary-deep mb-3">Your certificates</h3>
      <ul className="space-y-2">
        {items.map((c) => (
          <li
            key={c.certificateId}
            className="rounded-xl border border-[rgba(6,64,43,0.08)] bg-sand/30 px-3 py-2 flex items-center gap-3 flex-wrap"
          >
            <div className="flex-1 min-w-0">
              <div className="font-bold text-textDark truncate">{c.certificateType}</div>
              <div className="text-[11px] text-textMuted">
                {c.certificateId} · Issued {formatDate(c.issuedAt)}
              </div>
            </div>
            <BadgePill level={c.badgeLevel} />
            <div className="flex items-center gap-2">
              <Link
                to={`/certificate/verify/${c.certificateId}`}
                className="btn-ghost text-xs px-3 py-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5" /> Verify
              </Link>
              <a
                href={getCertificateDownloadUrl(c.certificateId)}
                className="btn-primary text-xs px-3 py-1.5"
              >
                <Download className="w-3.5 h-3.5" /> PDF
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
