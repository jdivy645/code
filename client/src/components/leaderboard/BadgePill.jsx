import { getBadgeStyle } from '../../utils/badge.js';

export default function BadgePill({ level, size = 'sm' }) {
  const style = getBadgeStyle(level);
  const padding = size === 'lg' ? 'px-3 py-1.5 text-sm' : 'px-2.5 py-1 text-[11px]';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-bold ring-1 ${style.ring} ${style.text} ${style.bg} ${padding}`}
      title={level}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {level}
    </span>
  );
}
