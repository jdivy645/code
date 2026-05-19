import SectionHeading from '../common/SectionHeading.jsx';
import { Car, Gauge, LineChart, Sprout } from 'lucide-react';

const steps = [
  {
    icon: Car,
    title: 'Choose Calculator',
    text: 'Select vehicle fuel or electricity saving calculator.',
  },
  {
    icon: Gauge,
    title: 'Enter Simple Data',
    text: 'Add kilometers, vehicle type, fuel type, monthly units, or zero-use hours.',
  },
  {
    icon: Sprout,
    title: 'Get Result in kg',
    text: 'The app calculates the carbon value using the given formulas.',
  },
  {
    icon: LineChart,
    title: 'Support Public Awareness',
    text: 'Your anonymous result helps build public dashboard insights for everyone.',
  },
];

export default function WebsiteGuide() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeading
        eyebrow="How it works"
        title="A four-step guide"
        subtitle="Built for non-technical users. Calculate your impact in less than a minute."
        align="center"
      />
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {steps.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={s.title} className="card p-6 relative overflow-hidden">
              <div className="absolute right-3 top-3 text-7xl font-extrabold text-sand/80 leading-none select-none">
                {i + 1}
              </div>
              <div className="kpi-icon mb-4 bg-sage/60">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-textDark text-lg">{s.title}</h3>
              <p className="mt-1 text-sm text-textMuted">{s.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
