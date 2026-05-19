import { Award, Leaf, QrCode } from 'lucide-react';
import BadgePill from '../leaderboard/BadgePill.jsx';
import { formatKg } from '../../utils/formatters.js';

function fallbackName(participantCode) {
  const tail = String(participantCode || '').slice(-4) || '????';
  return `Green Citizen #${tail}`;
}

export default function CertificatePreviewCard({
  displayName,
  participantCode,
  certificateType,
  badgeLevel,
  district,
  totalCarbonSavedKg,
  netGreenImpactKg,
  ecoScore,
}) {
  const name = displayName || fallbackName(participantCode);
  return (
    <div className="relative rounded-2xl border-2 border-primary-deep/80 bg-cream overflow-hidden shadow-soft">
      {/* Frame */}
      <div className="absolute inset-2 rounded-xl border border-sageBorder pointer-events-none" />

      {/* Top sage band */}
      <div className="bg-sage/70 px-5 sm:px-8 py-3 flex items-center justify-between">
        <div>
          <div className="text-sm font-extrabold text-primary-deep">Rajasthan Carbon Mitra</div>
          <div className="text-[10px] text-textDark/80">Carbon Emission & Saving Calculator</div>
        </div>
        <div className="text-[10px] font-bold tracking-widest text-primary-deep">
          PUBLIC AWARENESS INITIATIVE
        </div>
      </div>

      <div className="px-5 sm:px-8 py-6 text-center">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-primary-deep mb-2">
          <Award className="w-3.5 h-3.5" /> CERTIFICATE
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-primary-deep">
          Certificate of {certificateType || 'Participation'}
        </h3>
        <p className="text-xs text-textMuted mt-1">This certificate is proudly presented to</p>
        <p className="mt-2 text-lg sm:text-2xl font-extrabold text-textDark break-words">
          {name}
        </p>

        <div className="w-32 h-px bg-sageBorder mx-auto my-4" />

        <p className="text-xs sm:text-sm text-textDark/80 max-w-md mx-auto">
          For contributing to a greener Rajasthan through carbon-saving actions tracked
          anonymously on the public awareness platform.
        </p>

        <div className="grid grid-cols-3 gap-2 mt-5">
          <Stat label="Carbon Saved" value={`${formatKg(totalCarbonSavedKg)} kg`} />
          <Stat label="Net Green Impact" value={`${formatKg(netGreenImpactKg)} kg`} />
          <Stat label="Eco Score" value={String(ecoScore || 0)} />
        </div>

        <div className="mt-5 inline-flex items-center gap-2">
          <Leaf className="w-3.5 h-3.5 text-primary-deep" />
          <BadgePill level={badgeLevel || 'Green Participant'} />
        </div>
      </div>

      {/* Footer hint */}
      <div className="px-5 sm:px-8 pb-5 pt-2 flex items-center justify-between text-[10px] text-textMuted">
        <span>District: <strong className="text-textDark">{district || 'Not specified'}</strong></span>
        <span className="inline-flex items-center gap-1">
          <QrCode className="w-3 h-3" /> QR + ID on the downloaded PDF
        </span>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl bg-sand border border-sageBorder px-2 py-2">
      <div className="text-[9px] uppercase tracking-wider text-textMuted font-bold">{label}</div>
      <div className="text-sm font-extrabold text-primary-deep">{value}</div>
    </div>
  );
}
