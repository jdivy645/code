import FormulaGuide from '../components/about/FormulaGuide.jsx';
import FAQ from '../components/about/FAQ.jsx';

export default function About() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="mb-8">
        <div className="pill-green mb-3">About</div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-primary-deep tracking-tight">
          About Rajasthan Carbon Mitra
        </h1>
        <p className="mt-3 text-textMuted max-w-3xl">
          This tool is designed for public awareness. It uses predefined formulas to calculate
          carbon values from vehicle fuel use and electricity saving hours. No personal login is
          required. Your anonymous contribution helps build a public dashboard for Rajasthan.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <FormulaGuide />
        </div>
        <div className="space-y-6">
          <div className="card-glow p-6">
            <h2 className="text-xl font-bold text-primary-deep">What data we collect</h2>
            <ul className="mt-3 space-y-2 text-textMuted text-sm">
              <li>• Calculator inputs (km, fuel, units, hours)</li>
              <li>• Optional: District in Rajasthan</li>
              <li>• Optional: User category (Citizen, Student, Business, Factory, Office, Other)</li>
              <li>• Timestamp of submission</li>
            </ul>
            <h3 className="mt-5 font-bold text-textDark">What we never collect</h3>
            <ul className="mt-2 space-y-2 text-textMuted text-sm">
              <li>• Name, phone, email, address, Aadhaar</li>
              <li>• Passwords or login credentials</li>
              <li>• Device identifiers or tracking data</li>
            </ul>
          </div>
          <FAQ />
        </div>
      </div>
    </section>
  );
}
