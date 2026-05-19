import { Filter, ArrowUpDown } from 'lucide-react';
import { DISTRICTS, USER_CATEGORIES } from '../../utils/constants.js';

const SORTS = [
  { value: 'carbonSaved', label: 'Carbon Saved' },
  { value: 'ecoScore', label: 'Eco Score' },
  { value: 'netImpact', label: 'Net Impact' },
  { value: 'entries', label: 'Most Entries' },
  { value: 'latest', label: 'Latest Contributors' },
];

export default function LeaderboardFilters({ filters, onChange, onReset }) {
  const set = (k, v) => onChange({ ...filters, [k]: v, page: 1 });

  return (
    <div className="card-glow p-4 sm:p-5 flex flex-wrap items-end gap-3">
      <div className="flex items-center gap-1.5 text-textMuted text-sm mr-2">
        <Filter className="w-4 h-4" /> Filters
      </div>

      <div>
        <label className="label">District</label>
        <select
          className="input min-w-[10rem]"
          value={filters.district || 'all'}
          onChange={(e) => set('district', e.target.value)}
        >
          <option value="all">All districts</option>
          {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      <div>
        <label className="label">Category</label>
        <select
          className="input min-w-[9rem]"
          value={filters.category || 'all'}
          onChange={(e) => set('category', e.target.value)}
        >
          <option value="all">All categories</option>
          {USER_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div>
        <label className="label flex items-center gap-1.5">
          <ArrowUpDown className="w-3.5 h-3.5" /> Sort by
        </label>
        <select
          className="input min-w-[10rem]"
          value={filters.sort || 'carbonSaved'}
          onChange={(e) => set('sort', e.target.value)}
        >
          {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="btn-secondary"
      >
        Reset
      </button>
    </div>
  );
}
