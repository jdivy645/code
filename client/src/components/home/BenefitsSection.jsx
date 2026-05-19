import Reveal from '../common/Reveal.jsx';
import { Leaf, Calculator, Users } from 'lucide-react';

const items = [
  {
    icon: Leaf,
    title: 'Why carbon tracking matters',
    body:
      'Small daily choices add up. Transparent estimates help households, commuters, and enterprises see where impact concentrates — and where savings are realistic.',
  },
  {
    icon: Calculator,
    title: 'How the calculators work',
    body:
      'Vehicle emissions use RSPCB-specified factors by vehicle and fuel type. Electricity savings combine your monthly units with hours of avoided use using the provided coefficient.',
  },
  {
    icon: Users,
    title: 'Benefits to citizens',
    body:
      'Understand your footprint, compare trends on the dashboard, and export a concise PDF report for awareness drives, classrooms, or internal sustainability reviews.',
  },
];

export default function BenefitsSection() {
  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((it, idx) => {
          const Icon = it.icon;
          return (
            <Reveal key={it.title} delay={idx * 120}>
              <article className="card p-8 lift relative overflow-hidden h-full">
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-sand/70 blur-2xl" />
                <div className="relative kpi-icon bg-sage/60 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="relative text-2xl font-extrabold tracking-tight text-textDark">
                  {it.title}
                </h3>
                <p className="relative mt-4 text-textMuted leading-relaxed">{it.body}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
