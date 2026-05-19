import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="kpi-icon mx-auto mb-4 bg-sage/60">
        <Leaf className="w-5 h-5" />
      </div>
      <h1 className="text-4xl font-extrabold text-primary-deep">Page not found</h1>
      <p className="mt-2 text-textMuted">The page you are looking for does not exist.</p>
      <Link to="/" className="btn-primary mt-6">Back to home</Link>
    </section>
  );
}
