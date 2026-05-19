import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, AlertCircle, Download, ShieldCheck, Sparkles } from 'lucide-react';
import CertificatePreviewCard from '../components/certificate/CertificatePreviewCard.jsx';
import CertificateEligibilityCard from '../components/certificate/CertificateEligibilityCard.jsx';
import MyCertificatesList from '../components/certificate/MyCertificatesList.jsx';
import { fetchMyRank } from '../api/leaderboardApi.js';
import {
  generateCertificate,
  listMyCertificates,
  getCertificateDownloadUrl,
} from '../api/certificateApi.js';
import { getParticipant, saveParticipant } from '../utils/participant.js';

export default function Certificates() {
  const myCode = useMemo(() => getParticipant()?.participantCode || null, []);
  const initialName = useMemo(() => getParticipant()?.displayName || '', []);

  const [displayName, setDisplayName] = useState(initialName);
  const [me, setMe] = useState(null);
  const [myCerts, setMyCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [issued, setIssued] = useState(null);

  useEffect(() => {
    if (!myCode) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);

    Promise.all([
      fetchMyRank(myCode).catch(() => null),
      listMyCertificates(myCode).catch(() => []),
    ])
      .then(([m, certs]) => {
        if (cancelled) return;
        setMe(m);
        setMyCerts(certs || []);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(friendlyError(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [myCode]);

  async function handleGenerate(e) {
    e.preventDefault();
    if (!myCode || submitting) return;
    setSubmitting(true);
    setError(null);
    setIssued(null);
    try {
      const cleaned = (displayName || '').trim().slice(0, 50);
      if (cleaned) saveParticipant({ displayName: cleaned });

      const cert = await generateCertificate({
        participantCode: myCode,
        displayName: cleaned || null,
      });
      setIssued(cert);
      const fresh = await listMyCertificates(myCode);
      setMyCerts(fresh || []);
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="mb-6">
        <div className="pill-green mb-3 inline-flex items-center gap-1.5">
          <Award className="w-3.5 h-3.5" /> Green Impact Certificate
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-primary-deep tracking-tight">
          Earn your green certificate
        </h1>
        <p className="mt-2 text-textMuted max-w-2xl">
          Generate a PDF certificate that recognises your anonymous green impact.
          Each certificate carries a verification QR code, so anyone can confirm
          it later on this site.
        </p>
      </div>

      {!myCode ? <NoParticipantState /> : null}

      {error && (
        <div className="mb-6 flex items-start gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          <AlertCircle className="w-4 h-4 mt-0.5" />
          <div>
            <div className="font-semibold">{error.title}</div>
            <div>{error.body}</div>
          </div>
        </div>
      )}

      {myCode && (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {issued ? (
              <IssuedSuccessCard cert={issued} />
            ) : (
              <form onSubmit={handleGenerate} className="card-glow p-5 sm:p-6">
                <h2 className="font-bold text-primary-deep">Personalise your certificate</h2>
                <p className="text-sm text-textMuted">
                  Your name only appears on the certificate itself. No login, no email — just an anonymous display name of your choice.
                </p>

                <div className="mt-4">
                  <label className="label" htmlFor="displayName">
                    Display name (optional)
                  </label>
                  <input
                    id="displayName"
                    type="text"
                    className="input"
                    placeholder={`Green Citizen #${(myCode || '').slice(-4)}`}
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    maxLength={50}
                  />
                  <p className="text-[11px] text-textMuted mt-1">
                    Leave blank to use your anonymous handle. Max 50 characters. Avoid personal info.
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-3 flex-wrap">
                  <button
                    type="submit"
                    className="btn-primary disabled:opacity-60"
                    disabled={submitting || !me || (me?.totalEntries || 0) < 1}
                  >
                    <Sparkles className="w-4 h-4" />
                    {submitting ? 'Generating…' : 'Generate Certificate'}
                  </button>
                  <span className="text-[11px] text-textMuted">
                    Participant code: <code className="text-textDark">{myCode}</code>
                  </span>
                </div>
              </form>
            )}

            <CertificatePreviewCard
              displayName={displayName || me?.displayName}
              participantCode={myCode}
              certificateType={issued?.certificateType || previewType(me)}
              badgeLevel={issued?.badgeLevel || me?.badgeLevel}
              district={me?.district}
              totalCarbonSavedKg={me?.totalCarbonSavedKg}
              netGreenImpactKg={me?.netGreenImpactKg}
              ecoScore={me?.ecoScore}
            />

            <MyCertificatesList items={myCerts} loading={loading && !error} />
          </div>

          <aside className="space-y-6">
            <CertificateEligibilityCard me={me} />
            <div className="card-glow p-5">
              <h3 className="font-bold text-primary-deep mb-2">How verification works</h3>
              <ul className="text-sm text-textMuted space-y-2 list-disc list-inside">
                <li>Every certificate has a unique ID and matching QR code.</li>
                <li>Anyone can verify the ID at <strong>/certificate/verify/&lt;ID&gt;</strong>.</li>
                <li>No personal data is stored — only the anonymous impact snapshot.</li>
              </ul>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

function previewType(me) {
  if (!me) return 'Participation';
  const kg = Number(me.totalCarbonSavedKg) || 0;
  if (kg >= 50) return 'Green Achievement';
  if (kg >= 1) return 'Green Contribution';
  return 'Participation';
}

function NoParticipantState() {
  return (
    <div className="card-glow p-10 text-center mb-6">
      <Award className="w-10 h-10 mx-auto text-primary-deep mb-3" />
      <h2 className="text-xl font-bold text-primary-deep">No anonymous record yet</h2>
      <p className="text-textMuted mt-1 max-w-md mx-auto">
        Run a calculation first — your browser will get an anonymous participant code, and your impact will appear here.
      </p>
      <Link to="/calculator" className="btn-primary mt-5">Start Calculating</Link>
    </div>
  );
}

function IssuedSuccessCard({ cert }) {
  return (
    <div className="card-glow p-5 sm:p-6 border-2 border-success/40 bg-emerald-50">
      <div className="flex items-start gap-3">
        <div className="kpi-icon bg-emerald-100">
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <h2 className="font-extrabold text-primary-deep">Certificate ready</h2>
          <p className="text-sm text-textMuted">
            Your {cert.certificateType} certificate is saved with ID{' '}
            <code className="text-textDark font-bold">{cert.certificateId}</code>.
          </p>
          <div className="mt-4 flex items-center gap-2 flex-wrap">
            <a
              href={getCertificateDownloadUrl(cert.certificateId)}
              className="btn-primary"
            >
              <Download className="w-4 h-4" /> Download PDF
            </a>
            <Link
              to={`/certificate/verify/${cert.certificateId}`}
              className="btn-secondary"
            >
              <ShieldCheck className="w-4 h-4" /> Open verification page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function friendlyError(err) {
  if (err?.code === 'DB_UNAVAILABLE') {
    return {
      title: 'Database is offline.',
      body: 'Certificates are unavailable until MongoDB is reachable.',
    };
  }
  if (!err?.status) {
    return {
      title: 'Backend API is not reachable.',
      body: 'Check that the API is running and try again.',
    };
  }
  return {
    title: 'Could not load certificate data.',
    body: err.message || 'Please try again.',
  };
}
