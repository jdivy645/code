import { Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[rgba(6,64,43,0.08)] bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-8 h-8 rounded-full bg-primary text-cream flex items-center justify-center">
              <Leaf className="w-4 h-4" />
            </span>
            <span className="font-bold text-primary-deep">Rajasthan Carbon Mitra</span>
          </div>
          <p className="text-sm text-textMuted">
            A public awareness tool for citizens of Rajasthan to estimate carbon impact from
            vehicle fuel use and electricity saving.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-textDark mb-2">About</h4>
          <p className="text-sm text-textMuted">
            Built for the Rajasthan State Pollution Control Board. No login is required. Your
            anonymous data contributes to the public dashboard.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-textDark mb-2">Privacy</h4>
          <p className="text-sm text-textMuted">
            We do not collect names, emails, phone numbers, or any sensitive personal details.
            Only your calculator inputs and optional district / category are saved.
          </p>
        </div>
      </div>
      <div className="border-t border-[rgba(6,64,43,0.06)] py-4 text-center text-xs text-textMuted">
        © {new Date().getFullYear()} Rajasthan Carbon Mitra · Public environmental awareness
        initiative.
      </div>
    </footer>
  );
}
