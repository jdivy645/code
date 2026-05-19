import { Leaf } from 'lucide-react';
import calImage from '../../assets/cal.jpg';

export default function CalImageCard() {
  return (
    <div className="card-glow p-0 relative overflow-hidden">
      <div className="relative">
        <img
          src={calImage}
          alt="Green Rajasthan landscape"
          className="w-full h-56 sm:h-64 object-cover"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-primary-deep/85 via-primary-deep/25 to-transparent"
        />
        <div className="absolute top-3 left-3 pill bg-cream/90 text-primary-deep">
          <Leaf className="w-3.5 h-3.5" /> Greener Rajasthan
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 text-cream">
          <h3 className="text-base sm:text-lg font-extrabold leading-tight">
            Every calculation plants a data point.
          </h3>
          <p className="text-xs sm:text-sm text-cream/85 mt-1">
            Your anonymous entry shapes the public dashboard the State Pollution
            Control Board uses to track impact.
          </p>
        </div>
      </div>
    </div>
  );
}
