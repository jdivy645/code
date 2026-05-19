export function SkeletonCard({ className = '' }) {
  return (
    <div className={`card p-5 animate-pulse ${className}`}>
      <div className="h-4 w-24 bg-sand rounded mb-3" />
      <div className="h-7 w-32 bg-sage/60 rounded" />
    </div>
  );
}

export function SkeletonChart() {
  return (
    <div className="card p-5 animate-pulse">
      <div className="h-4 w-32 bg-sand rounded mb-4" />
      <div className="h-56 w-full bg-sand/60 rounded-xl" />
    </div>
  );
}
