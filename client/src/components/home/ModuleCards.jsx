import { Link } from 'react-router-dom';
import { Car, Zap, ArrowRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading.jsx';
import Reveal from '../common/Reveal.jsx';

export default function ModuleCards() {
  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Reveal><SectionHeading
        eyebrow="Two simple modules"
        title="What this calculator covers"
        align="center"
      /></Reveal>
      <div className="mt-10 grid md:grid-cols-2 gap-6">
        <Reveal>
          <div className="card-glow p-7 lift relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-sage/30 blur-2xl" />
            <div className="relative flex items-center gap-3 mb-3">
              <div className="kpi-icon bg-sage/60 animate-float-slow"><Car className="w-5 h-5" /></div>
              <h3 className="text-xl font-bold text-primary-deep">Vehicle Fuel Calculator</h3>
            </div>
            <p className="relative text-textMuted">
              Estimates carbon value based on travel distance, vehicle type, and fuel type.
              Two-wheeler automatically uses petrol. Four-wheeler asks for petrol or diesel.
            </p>
            <Link to="/calculator" className="btn-primary mt-5 relative">
              Open Vehicle Calculator <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="card-glow p-7 lift relative overflow-hidden">
            <div className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-warningAmber/25 blur-2xl" />
            <div className="relative flex items-center gap-3 mb-3">
              <div className="kpi-icon bg-warningAmber/30 animate-float-fast"><Zap className="w-5 h-5" /></div>
              <h3 className="text-xl font-bold text-primary-deep">Electricity Saving Calculator</h3>
            </div>
            <p className="relative text-textMuted">
              Estimates carbon saved based on monthly electricity units and the number of hours
              electricity was not used. A simple measure of conscious saving habits.
            </p>
            <Link to="/calculator" className="btn-secondary mt-5 relative">
              Open Electricity Calculator <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
