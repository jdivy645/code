import Reveal from '../common/Reveal.jsx';

const modules = import.meta.glob('../../assets/marquee/*.{jpg,jpeg,png,webp,svg}', {
  eager: true,
  import: 'default',
});

const images = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, src]) => ({
    src,
    alt: path.split('/').pop().replace(/\.[^.]+$/, ''),
  }));

export default function ImageMarquee() {
  if (images.length === 0) return null;

  // Duplicate the list so the strip can loop seamlessly.
  const strip = [...images, ...images];

  return (
    <section className="relative py-12 overflow-hidden bg-gradient-to-b from-cream via-sand/30 to-cream">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-10 -left-20 w-72 h-72 rounded-full bg-sage/30 blur-3xl animate-blob" />
        <div className="absolute bottom-0 -right-20 w-80 h-80 rounded-full bg-successGreen/15 blur-3xl animate-blob-2" />
      </div>

      <Reveal>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <div className="pill-green mb-3 inline-flex">Gallery</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-primary-deep tracking-tight">
            A glimpse of green Rajasthan
          </h2>
          <p className="text-textMuted mt-1">
            Visuals that remind us why every kilogram of saved carbon matters.
          </p>
        </div>
      </Reveal>

      <div className="marquee-mask relative">
        <div className="marquee-track flex gap-5 w-max will-change-transform px-4">
          {strip.map((img, i) => (
            <figure
              key={`${img.src}-${i}`}
              className="group shrink-0 w-[340px] sm:w-[380px] aspect-[16/9] rounded-3xl overflow-hidden shadow-soft border border-[rgba(6,64,43,0.08)] bg-cream relative"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-dark/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="pointer-events-none absolute bottom-3 left-3 right-3 text-cream text-sm font-semibold capitalize translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                {img.alt.replace(/[-_]/g, ' ')}
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
