export function formatKg(n) {
  if (n == null || isNaN(n)) return '0.00';
  const v = Number(n);
  if (v >= 1000) return v.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  return v.toFixed(2);
}

export function formatDate(d) {
  if (!d) return '';
  const dt = new Date(d);
  return dt.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatNumber(n) {
  if (n == null || isNaN(n)) return '0';
  return Number(n).toLocaleString('en-IN');
}
