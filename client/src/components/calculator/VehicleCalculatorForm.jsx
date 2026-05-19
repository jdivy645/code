import { useEffect, useMemo, useState } from 'react';
import { Bike, Car, Fuel, AlertCircle, Calculator, MapPin, Users } from 'lucide-react';
import { DISTRICTS, USER_CATEGORIES } from '../../utils/constants.js';
import FormulaBox from './FormulaBox.jsx';
import DrivingCarHeader from './DrivingCarHeader.jsx';
import { previewVehicleCarbon } from '../../utils/calculations.js';
import { submitCalculation } from '../../api/calculationApi.js';
import { getOrCreateParticipantCode, saveParticipant } from '../../utils/participant.js';

const initial = {
  district: 'Not specified',
  userCategory: 'Not specified',
  kmTravelled: '',
  vehicleType: 'twoWheeler',
  fuelType: 'petrol',
};

export default function VehicleCalculatorForm({ onResult }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (form.vehicleType === 'twoWheeler' && form.fuelType !== 'petrol') {
      setForm((f) => ({ ...f, fuelType: 'petrol' }));
    }
  }, [form.vehicleType, form.fuelType]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const preview = useMemo(() => {
    return previewVehicleCarbon({
      kmTravelled: form.kmTravelled,
      vehicleType: form.vehicleType,
      fuelType: form.fuelType,
    });
  }, [form]);

  const formula = useMemo(() => {
    if (form.vehicleType === 'twoWheeler') return '(kmTravelled / 35) * 2.31';
    if (form.vehicleType === 'fourWheeler') {
      return form.fuelType === 'diesel'
        ? '(kmTravelled / 15) * 2.68'
        : '(kmTravelled / 13) * 2.31';
    }
    return '';
  }, [form.vehicleType, form.fuelType]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const km = Number(form.kmTravelled);
    if (!Number.isFinite(km) || km <= 0) {
      setError('Kilometers travelled must be greater than 0.');
      return;
    }

    setSubmitting(true);
    try {
      const participantCode = getOrCreateParticipantCode(form.district);
      const res = await submitCalculation({
        calculatorType: 'vehicle',
        district: form.district,
        userCategory: form.userCategory,
        participantCode,
        vehicle: {
          kmTravelled: km,
          vehicleType: form.vehicleType,
          fuelType: form.vehicleType === 'twoWheeler' ? 'petrol' : form.fuelType,
        },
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
          { label: 'Kilometers travelled', value: `${km} km` },
          {
            label: 'Vehicle type',
            value: form.vehicleType === 'twoWheeler' ? 'Two Wheeler' : 'Four Wheeler',
          },
          { label: 'Fuel type', value: (data.vehicle?.fuelType || form.fuelType).toUpperCase() },
          { label: 'District', value: form.district },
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
      aria-label="Vehicle carbon calculator"
    >
      <DrivingCarHeader vehicleType={form.vehicleType} />

      <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-sage/30 blur-2xl" />

      <header className="relative flex items-center gap-3 mb-6">
        <div className="kpi-icon bg-sage/60 animate-float-slow">
          <Car className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-extrabold text-primary-deep">Vehicle / Fuel</h2>
          <p className="text-sm text-textMuted">Enter your trip details for an instant CO₂ estimate.</p>
        </div>
      </header>

      <div className="relative grid sm:grid-cols-2 gap-4">
        <div>
          <label className="label flex items-center gap-1.5" htmlFor="v-district">
            <MapPin className="w-3.5 h-3.5 text-primary-deep" /> District (optional)
          </label>
          <select
            id="v-district"
            className="input"
            value={form.district}
            onChange={(e) => set('district', e.target.value)}
          >
            {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="label flex items-center gap-1.5" htmlFor="v-cat">
            <Users className="w-3.5 h-3.5 text-primary-deep" /> User category (optional)
          </label>
          <select
            id="v-cat"
            className="input"
            value={form.userCategory}
            onChange={(e) => set('userCategory', e.target.value)}
          >
            {USER_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="relative mt-5">
        <label className="label" htmlFor="v-km">Kilometers travelled</label>
        <div className="relative">
          <input
            id="v-km"
            type="number"
            min="0"
            step="0.1"
            inputMode="decimal"
            required
            className="input pr-14"
            placeholder="e.g. 120"
            value={form.kmTravelled}
            onChange={(e) => set('kmTravelled', e.target.value)}
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-textMuted">
            km
          </span>
        </div>
      </div>

      <div className="relative mt-5">
        <div className="label">Vehicle type</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { key: 'twoWheeler', label: 'Two Wheeler', sub: 'Uses petrol (auto)', Icon: Bike },
            { key: 'fourWheeler', label: 'Four Wheeler', sub: 'Choose petrol or diesel', Icon: Car },
          ].map(({ key, label, sub, Icon }) => {
            const isActive = form.vehicleType === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => set('vehicleType', key)}
                aria-pressed={isActive}
                className={`group flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                  isActive
                    ? 'border-primary bg-gradient-to-br from-sand/80 to-sage/30 shadow-soft'
                    : 'border-[rgba(6,64,43,0.12)] bg-cream hover:border-primary/40 hover:bg-sand/40'
                }`}
              >
                <span className={`w-10 h-10 rounded-full flex items-center justify-center ${isActive ? 'bg-primary text-cream' : 'bg-sand text-primary-deep'}`}>
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <div className="font-bold text-textDark">{label}</div>
                  <div className="text-xs text-textMuted">{sub}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative mt-5">
        <div className="label">Fuel type</div>
        {form.vehicleType === 'twoWheeler' ? (
          <div className="rounded-xl bg-sand/60 border border-sageBorder/40 px-4 py-3 text-sm text-textDark flex items-center gap-2">
            <Fuel className="w-4 h-4 text-primary-deep" />
            <span>Two-wheeler fuel is considered <strong>petrol</strong> for this calculator.</span>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {['petrol', 'diesel'].map((ft) => {
              const isActive = form.fuelType === ft;
              return (
                <button
                  key={ft}
                  type="button"
                  onClick={() => set('fuelType', ft)}
                  aria-pressed={isActive}
                  className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-bold capitalize transition-all duration-300 ${
                    isActive
                      ? 'border-primary bg-gradient-to-br from-sand/80 to-sage/30 text-primary-deep shadow-soft'
                      : 'border-[rgba(6,64,43,0.12)] bg-cream text-textDark hover:border-primary/40 hover:bg-sand/40'
                  }`}
                >
                  <Fuel className="w-4 h-4" /> {ft}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="relative mt-6">
        <FormulaBox
          formula={formula}
          note={preview ? `Live preview: ~${preview.carbonKg} kg (final value calculated by server)` : 'Enter kilometers to see a live preview.'}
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
        {submitting ? 'Calculating…' : 'Calculate Carbon'}
      </button>
    </form>
  );
}
