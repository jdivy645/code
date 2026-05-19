export default function StatCard({ icon, label, value, suffix, hint, tone, accent = 'sand' }) {
  const Icon = icon;
  const valueTone =
    tone === 'good' ? 'text-successGreen' :
    tone === 'warn' ? 'text-warningAmber' :
    'text-primary-deep';
  return (
    <div className="card p-5 flex items-start gap-4">
      <div className={`kpi-icon bg-${accent} shrink-0`}>
        {Icon ? <Icon className="w-5 h-5" /> : null}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm text-textMuted">{label}</div>
        <div className={`text-2xl font-extrabold tracking-tight truncate ${valueTone}`}>
          {value}
          {suffix && <span className="text-sm text-textMuted font-semibold ml-1">{suffix}</span>}
        </div>
        {hint && (
          <div className="text-[11px] text-textMuted mt-1 truncate" title={hint}>
            {hint}
          </div>
        )}
      </div>
    </div>
  );
}
