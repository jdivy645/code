import { DISTRICTS } from '../../utils/constants.js';
import { Filter, X } from 'lucide-react';

export default function DashboardFilters({ filters, onChange, onReset }) {
  const set = (k, v) => onChange({ ...filters, [k]: v });
  const hasAny = filters.from || filters.to || filters.district || filters.type;

  return (
    <div className="card p-4 flex flex-wrap items-end gap-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-primary-deep">
        <Filter className="w-4 h-4" /> Filters
      </div>
      <div>
        <label className="label" htmlFor="f-from">From</label>
        <input
          id="f-from"
          type="date"
          className="input"
          value={filters.from || ''}
          onChange={(e) => set('from', e.target.value)}
        />
      </div>
      <div>
        <label className="label" htmlFor="f-to">To</label>
        <input
          id="f-to"
          type="date"
          className="input"
          value={filters.to || ''}
          onChange={(e) => set('to', e.target.value)}
        />
      </div>
      <div>
        <label className="label" htmlFor="f-district">District</label>
        <select
          id="f-district"
          className="input"
          value={filters.district || ''}
          onChange={(e) => set('district', e.target.value)}
        >
          <option value="">All districts</option>
          {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="f-type">Calculator type</label>
        <select
          id="f-type"
          className="input"
          value={filters.type || ''}
          onChange={(e) => set('type', e.target.value)}
        >
          <option value="">All types</option>
          <option value="vehicle">Vehicle</option>
          <option value="electricity">Electricity</option>
        </select>
      </div>
      {hasAny && (
        <button onClick={onReset} className="btn-ghost">
          <X className="w-4 h-4" /> Clear
        </button>
      )}
    </div>
  );
}
