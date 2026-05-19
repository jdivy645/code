export default function StatCard({ icon, label, value, suffix, accent = 'sand' }) {
  const Icon = icon;
  return (
    <div className="card p-5 flex items-center gap-4">
      <div className={`kpi-icon bg-${accent}`}>
        {Icon ? <Icon className="w-5 h-5" /> : null}
      </div>
      <div className="min-w-0">
        <div className="text-sm text-textMuted">{label}</div>
        <div className="text-2xl font-extrabold text-primary-deep tracking-tight truncate">
          {value}
          {suffix && <span className="text-sm text-textMuted font-semibold ml-1">{suffix}</span>}
        </div>
      </div>
    </div>
  );
}
