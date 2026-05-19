import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Leaf, Sparkles } from 'lucide-react';
import FloatingLeaves from '../common/FloatingLeaves.jsx';
import Reveal from '../common/Reveal.jsx';

export default function HeroSection() {
  return (
    <section className="bg-hero relative overflow-hidden">
      {/* Animated organic blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-sage/40 blur-3xl animate-blob" />
        <div className="absolute -bottom-32 -left-24 w-[460px] h-[460px] rounded-full bg-successGreen/20 blur-3xl animate-blob-2" />
        <div className="absolute top-1/3 left-1/2 w-[260px] h-[260px] rounded-full bg-warningAmber/15 blur-3xl animate-blob" />
      </div>

      {/* Drifting leaves */}
      <FloatingLeaves />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div className="pill-green mb-5">
            <Sparkles className="w-3.5 h-3.5" /> Rajasthan State Pollution Control Board
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight">
            <span className="text-primary-deep">Calculate Your Carbon Impact for a </span>
            <span className="shine-text">Greener Rajasthan</span>
          </h1>
          <p className="mt-5 text-lg text-textMuted max-w-xl">
            A simple public tool for Rajasthan citizens to calculate carbon impact from vehicle
            fuel use and electricity saving actions. Enter your data, view your result in
            kilograms, and contribute anonymous insights to a public environmental dashboard.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/calculator" className="btn-primary animate-pulse-ring">
              Start Calculating <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/dashboard" className="btn-secondary">
              <BarChart3 className="w-4 h-4" /> View Public Dashboard
            </Link>
          </div>
          <div className="mt-8 flex items-center gap-6 text-sm text-textMuted">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-successGreen animate-pulse" /> No login required
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-warningAmber animate-pulse" /> Anonymous data only
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="grid grid-cols-2 gap-4 relative">
            <div className="rounded-3xl bg-primary text-cream p-6 shadow-soft h-56 flex flex-col justify-between animate-float-slow">
              <Leaf className="w-7 h-7" />
              <div>
                <div className="text-3xl font-extrabold">CO₂</div>
                <div className="text-sm opacity-90">in kilograms</div>
              </div>
            </div>
            <div className="rounded-3xl bg-sage p-6 shadow-soft h-56 flex flex-col justify-between text-primary-deep animate-float-fast">
              <BarChart3 className="w-7 h-7" />
              <div>
                <div className="text-2xl font-extrabold">Public</div>
                <div className="text-sm">Dashboard insights</div>
              </div>
            </div>
            <div className="col-span-2 rounded-3xl bg-sand p-6 shadow-soft text-primary-deep lift">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold uppercase tracking-wide opacity-70">
                    Two modules
                  </div>
                  <div className="mt-1 text-xl font-bold">
                    Vehicle Fuel · Electricity Saving
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center animate-float-slow">
                  <Sparkles className="w-5 h-5 text-primary-deep" />
                </div>
              </div>
              <p className="mt-3 text-sm opacity-80">
                Built with the formulas defined in the RSPCB project brief. Results rounded to two
                decimal places.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
