import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, ShieldX, Download, ArrowRight, Search } from 'lucide-react';
import { verifyCertificate, getCertificateDownloadUrl } from '../api/certificateApi.js';
import { formatDate, formatKg } from '../utils/formatters.js';
import BadgePill from '../components/leaderboard/BadgePill.jsx';

export default function CertificateVerify() {
  const { certificateId } = useParams();
  const [cert, setCert] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');

  // Manual lookup field — used when someone lands on /certificate/verify with no ID.
  const [manualId, setManualId] = useState('');

  useEffect(() => {
    if (!certificateId) {
      setStatus('idle');
      return;
    }
    let cancelled = false;
    setStatus('loading');
    setErrorMessage('');

    verifyCertificate(certificateId)
      .then((data) => {
        if (cancelled) return;
        if (data) {
          setCert(data);
          setStatus('valid');
        } else {
          setStatus('invalid');
        }
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.status === 404) {
          setStatus('invalid');
        } else if (err.code === 'DB_UNAVAILABLE') {
          setStatus('db');
          setErrorMessage('Database is offline — please try again later.');
        } else {
          setStatus('error');
          setErrorMessage(err.message || 'Could not verify certificate.');
        }
      });

    return () => { cancelled = true; };
  }, [certificateId]);

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="mb-6">
        <div className="pill-green mb-3 inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" /> Certificate Verification
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-primary-deep tracking-tight">
          Verify a Carbon Mitra certificate
        </h1>
        <p className="mt-2 text-textMuted">
          Anyone can check whether a certificate ID was actually issued by this platform. No login required.
        </p>
      </div>

      {!certificateId && (
        <form
          className="card-glow p-5 sm:p-6 mb-6"
          onSubmit={(e) => {
            e.preventDefault();
            const id = manualId.trim().toUpperCase();
            if (id) window.location.assign(`/certificate/verify/${id}`);
          }}
        >
          <label className="label" htmlFor="manualId">Certificate ID</label>
          <div className="flex gap-2 flex-wrap">
            <input
              id="manualId"
              type="text"
              className="input flex-1 min-w-[220px]"
              placeholder="e.g. CERT-XXXX-XXXXXXXX"
              value={manualId}
              onChange={(e) => setManualId(e.target.value)}
            />
            <button type="submit" className="btn-primary">
              <Search className="w-4 h-4" /> Verify
            </button>
          </div>
        </form>
      )}

      {status === 'loading' && (
        <div className="card-glow p-10 text-center text-textMuted">Verifying…</div>
      )}

      {status === 'invalid' && (
        <ResultCard
          tone="bad"
          title="Certificate not found"
          body={
            <>
              No certificate with ID{' '}
              <code className="text-textDark font-bold">{certificateId}</code>{' '}
              exists on this platform. Check the ID and try again.
            </>
          }
        />
      )}

      {(status === 'error' || status === 'db') && (
        <ResultCard
          tone="bad"
          title="Could not verify right now"
          body={errorMessage || 'Please try again later.'}
        />
      )}

      {status === 'valid' && cert && (
        <VerifiedCard cert={cert} />
      )}
    </section>
  );
}

function ResultCard({ tone, title, body }) {
  const good = tone === 'good';
  const Icon = good ? ShieldCheck : ShieldX;
  return (
    <div
      className={`card-glow p-6 sm:p-8 border-2 ${
        good ? 'border-success/40 bg-emerald-50' : 'border-red-200 bg-red-50'
      }`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`w-7 h-7 ${good ? 'text-success' : 'text-red-600'}`} />
        <div>
          <h2 className={`font-extrabold ${good ? 'text-primary-deep' : 'text-red-800'}`}>
            {title}
          </h2>
          <p className={`mt-1 text-sm ${good ? 'text-textDark' : 'text-red-800'}`}>{body}</p>
        </div>
      </div>
    </div>
  );
}

function VerifiedCard({ cert }) {
  return (
    <div className="space-y-5">
      <ResultCard
        tone="good"
        title="Certificate verified"
        body={
          <>
            This certificate was issued by Rajasthan Carbon Mitra. Issued on{' '}
            <strong>{formatDate(cert.issuedAt)}</strong>.
          </>
        }
      />

      <div className="card-glow p-5 sm:p-6">
        <h3 className="font-bold text-primary-deep mb-3">Certificate details</h3>
        <dl className="grid sm:grid-cols-2 gap-y-3 gap-x-6 text-sm">
          <Row label="Certificate ID" value={<code className="text-textDark font-bold">{cert.certificateId}</code>} />
          <Row label="Type" value={cert.certificateType} />
          <Row label="Badge level" value={<BadgePill level={cert.badgeLevel} />} />
          <Row label="Name on certificate" value={cert.displayName || `Green Citizen #${(cert.participantCode || '').slice(-4)}`} />
          <Row label="District" value={cert.district} />
          <Row label="Category" value={cert.userCategory} />
          <Row label="Carbon saved" value={`${formatKg(cert.totalCarbonSavedKg)} kg`} />
          <Row label="Net green impact" value={`${formatKg(cert.netGreenImpactKg)} kg`} />
          <Row label="Eco score" value={String(cert.ecoScore || 0)} />
          <Row label="Total entries" value={String(cert.totalEntries || 0)} />
        </dl>

        <div className="mt-5 flex items-center gap-2 flex-wrap">
          <a href={getCertificateDownloadUrl(cert.certificateId)} className="btn-primary">
            <Download className="w-4 h-4" /> Download PDF
          </a>
          <Link to="/leaderboard" className="btn-secondary">
            <ArrowRight className="w-4 h-4" /> View leaderboard
          </Link>
        </div>
      </div>

      <p className="text-[11px] text-textMuted text-center">
        Anonymous public awareness certificate. No personal information is stored beyond the chosen display name.
      </p>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-3 sm:flex-col sm:gap-1">
      <dt className="text-textMuted text-xs uppercase tracking-wider font-bold">{label}</dt>
      <dd className="text-textDark font-medium">{value}</dd>
    </div>
  );
}
