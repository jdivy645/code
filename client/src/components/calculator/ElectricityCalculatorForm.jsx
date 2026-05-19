import { useMemo, useState } from 'react';
import { AlertCircle, Calculator, Zap, MapPin, Users, Gauge, Clock } from 'lucide-react';
import { DISTRICTS, USER_CATEGORIES } from '../../utils/constants.js';
import FormulaBox from './FormulaBox.jsx';
import PowerTowerHeader from './PowerTowerHeader.jsx';
import { previewElectricityCarbonSaved } from '../../utils/calculations.js';
import { submitCalculation } from '../../api/calculationApi.js';
import { getOrCreateParticipantCode, saveParticipant } from '../../utils/participant.js';

const initial = {
  district: 'Not specified',
  userCategory: 'Not specified',
  monthlyUnits: '',
  zeroHours: '',
};

export default function ElectricityCalculatorForm({ onResult }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const preview = useMemo(
    () =>
      previewElectricityCarbonSaved({
        monthlyUnits: form.monthlyUnits,
        zeroHours: form.zeroHours,
      }),
    [form.monthlyUnits, form.zeroHours]
  );

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const units = Number(form.monthlyUnits);
    const hours = Number(form.zeroHours);

    if (!Number.isFinite(units) || units < 0) {
      setError('Monthly units must be 0 or greater.');
      return;
    }
    if (!Number.isFinite(hours) || hours < 0) {
      setError('Zero-use hours must be 0 or greater.');
      return;
    }

    setSubmitting(true);
    try {
      const participantCode = getOrCreateParticipantCode(form.district);
      const res = await submitCalculation({
        calculatorType: 'electricity',
        district: form.district,
        userCategory: form.userCategory,
        participantCode,
        electricity: { monthlyUnits: units, zeroHours: hours },
      });

      const data = res.data;
      saveParticipant({
        district: form.district,
        userCategory: form.userCategory,
      });
      onResult({
        resultKg: data.resultKg,
        formulaUsed: data.formulaUsed,
        participantSummary: res.participantSummary || null,
        inputs: [
          { label: 'Monthly units', value: `${units} kWh` },
          { label: 'Zero-use hours', value: `${hours} h` },
          { label: 'District', value: form.district },
          { label: 'Category', value: form.userCategory },
        ],
      });
    } catch (err) {
      setError(err.message || 'Could not save calculation.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card-glow p-5 sm:p-6 lg:p-8 relative overflow-hidden"
      aria-label="Electricity carbon saved calculator"
    >
      <PowerTowerHeader />

      <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-warningAmber/20 blur-2xl" />

      <header className="relative flex items-center gap-3 mb-6">
        <div className="kpi-icon bg-warningAmber/30 animate-float-fast">
          <Zap className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-extrabold text-primary-deep">Electricity Saving</h2>
          <p className="text-sm text-textMuted">
            Estimate the CO₂ saved by hours of avoided electricity use.
          </p>
        </div>
      </header>

      <div className="relative grid sm:grid-cols-2 gap-4">
        <div>
          <label className="label flex items-center gap-1.5" htmlFor="e-district">
            <MapPin className="w-3.5 h-3.5 text-primary-deep" /> District (optional)
          </label>
          <select
            id="e-district"
            className="input"
            value={form.district}
            onChange={(e) => set('district', e.target.value)}
          >
            {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="label flex items-center gap-1.5" htmlFor="e-cat">
            <Users className="w-3.5 h-3.5 text-primary-deep" /> User category (optional)
          </label>
          <select
            id="e-cat"
            className="input"
            value={form.userCategory}
            onChange={(e) => set('userCategory', e.target.value)}
          >
            {USER_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="relative grid sm:grid-cols-2 gap-4 mt-5">
        <div>
          <label className="label flex items-center gap-1.5" htmlFor="e-units">
            <Gauge className="w-3.5 h-3.5 text-primary-deep" /> Monthly electricity units
          </label>
          <div className="relative">
            <input
              id="e-units"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              required
              className="input pr-16"
              placeholder="e.g. 1000"
              value={form.monthlyUnits}
              onChange={(e) => set('monthlyUnits', e.target.value)}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-textMuted">
              kWh
            </span>
          </div>
        </div>
        <div>
          <label className="label flex items-center gap-1.5" htmlFor="e-hours">
            <Clock className="w-3.5 h-3.5 text-primary-deep" /> Zero-use hours
          </label>
          <div className="relative">
            <input
              id="e-hours"
              type="number"
              min="0"
              step="0.1"
              inputMode="decimal"
              required
              className="input pr-14"
              placeholder="e.g. 10"
              value={form.zeroHours}
              onChange={(e) => set('zeroHours', e.target.value)}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-textMuted">
              h
            </span>
          </div>
        </div>
      </div>

      <div className="relative mt-6">
        <FormulaBox
          formula="monthlyUnits * zeroHours * 0.001134"
          note={
            preview
              ? `Live preview: ~${preview.carbonSavedKg} kg saved (final value calculated by server)`
              : 'Enter both fields to see a live preview.'
          }
        />
      </div>

      {error && (
        <div className="relative mt-4 flex items-start gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
          <AlertCircle className="w-4 h-4 mt-0.5" /> {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary mt-6 w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Calculator className="w-4 h-4" />
        {submitting ? 'Calculating…' : 'Calculate Carbon Saved'}
      </button>
    </form>
  );
}
