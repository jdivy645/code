import { useState } from 'react';
import { Calculator as CalcIcon, ArrowRight, BarChart3, Users, Leaf } from 'lucide-react';
import CalculatorTabs from '../components/calculator/CalculatorTabs.jsx';
import VehicleCalculatorForm from '../components/calculator/VehicleCalculatorForm.jsx';
import ElectricityCalculatorForm from '../components/calculator/ElectricityCalculatorForm.jsx';
import ResultCard from '../components/calculator/ResultCard.jsx';
import TipsPanel from '../components/calculator/TipsPanel.jsx';
import EcoFactsCard from '../components/calculator/EcoFactsCard.jsx';
import CommunityPulseCard from '../components/calculator/CommunityPulseCard.jsx';
import CarbonEquivalentsCard from '../components/calculator/CarbonEquivalentsCard.jsx';
import CalImageCard from '../components/calculator/CalImageCard.jsx';
import FloatingLeaves from '../components/common/FloatingLeaves.jsx';
import Reveal from '../components/common/Reveal.jsx';

export default function Calculator() {
  const [mode, setMode] = useState('vehicle');
  const [result, setResult] = useState(null);

  function handleResult(r) {
    setResult(r);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: window.scrollY + 80, behavior: 'smooth' });
    }
  }

  function changeMode(m) {
    setMode(m);
    setResult(null);
  }

  function reset() {
    setResult(null);
  }

  return (
    <section className="relative overflow-hidden">
      {/* Eco background blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-32 w-[460px] h-[460px] rounded-full bg-sage/35 blur-3xl animate-blob" />
        <div className="absolute top-1/2 -left-32 w-[420px] h-[420px] rounded-full bg-successGreen/15 blur-3xl animate-blob-2" />
        <div className="absolute bottom-0 right-1/3 w-[300px] h-[300px] rounded-full bg-warningAmber/15 blur-3xl animate-blob" />
      </div>

      {/* Drifting leaves */}
      <FloatingLeaves density={0.6} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
            <div className="max-w-2xl">
              <div className="pill-green mb-3 inline-flex">
                <CalcIcon className="w-3.5 h-3.5" /> Calculator
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                <span className="text-primary-deep">Calculate your </span>
                <span className="shine-text">carbon impact</span>
              </h1>
              <p className="mt-3 text-textMuted text-base sm:text-lg">
                Pick a calculator, enter your details, and get an instant result in kilograms.
                Your anonymous data helps build the public awareness dashboard.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-textMuted">
                <span className="pill bg-sand/70 text-textDark">
                  <span className="w-1.5 h-1.5 rounded-full bg-successGreen" /> No login
                </span>
                <span className="pill bg-sand/70 text-textDark">
                  <span className="w-1.5 h-1.5 rounded-full bg-warningAmber" /> Anonymous
                </span>
                <span className="pill bg-sand/70 text-textDark">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" /> Live preview
                </span>
              </div>
            </div>
            <div className="w-full md:w-auto md:shrink-0">
              <CalculatorTabs active={mode} onChange={changeMode} />
            </div>
          </div>
        </Reveal>

        {/* Row 1 — Form (left) + Result + extras (right) */}
        <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <Reveal>
              {mode === 'vehicle' ? (
                <VehicleCalculatorForm onResult={handleResult} />
              ) : (
                <ElectricityCalculatorForm onResult={handleResult} />
              )}
            </Reveal>
            <Reveal delay={160}>
              <CarbonEquivalentsCard />
            </Reveal>
          </div>
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <Reveal delay={120}>
              <ResultCard
                result={result}
                isElectricity={mode === 'electricity'}
                savedToDb={!!result}
                onReset={reset}
              />
            </Reveal>
            <Reveal delay={180}>
              <EcoFactsCard />
            </Reveal>
            <Reveal delay={240}>
              <CommunityPulseCard />
            </Reveal>
            <Reveal delay={300}>
              <CalImageCard />
            </Reveal>
          </div>
        </div>

        {/* Row 2 — Tips (left) + CTA (right) */}
        <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 mt-8 sm:mt-10 items-stretch">
          <Reveal className="lg:col-span-7 h-full">
            <div className="h-full">
              <TipsPanel mode={mode} />
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5 h-full">
            <div className="card-glow p-6 sm:p-7 relative overflow-hidden h-full flex flex-col">
              <div aria-hidden="true" className="absolute -top-12 -right-10 w-40 h-40 rounded-full bg-sage/35 blur-2xl" />
              <div aria-hidden="true" className="absolute -bottom-14 -left-10 w-40 h-40 rounded-full bg-warningAmber/15 blur-2xl" />

              <div className="relative flex items-center gap-3 mb-3">
                <div className="kpi-icon bg-sage/60 animate-float-slow">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-primary-deep">
                  See how you compare
                </h3>
              </div>

              <p className="relative text-textMuted text-sm">
                Aggregated insights from Rajasthan citizens — fully anonymous.
              </p>

              <div className="relative mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl bg-sand/70 border border-[rgba(6,64,43,0.08)] px-3 py-2.5">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-bold text-textMuted">
                    <Users className="w-3 h-3" /> Citizens
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-primary-deep mt-0.5">
                    Across districts
                  </div>
                </div>
                <div className="rounded-xl bg-sand/70 border border-[rgba(6,64,43,0.08)] px-3 py-2.5">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-bold text-textMuted">
                    <Leaf className="w-3 h-3" /> Categories
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-primary-deep mt-0.5">
                    Vehicle &amp; Power
                  </div>
                </div>
              </div>

              <ul className="relative mt-4 space-y-2 text-sm text-textDark">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-successGreen shrink-0" />
                  Compare totals across district and category
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-warningAmber shrink-0" />
                  Track monthly emission &amp; saving trends
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  See recent anonymous activity in real time
                </li>
              </ul>

              <a
                href="/dashboard"
                className="btn-primary mt-auto pt-2.5 self-start"
              >
                Open Dashboard <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
