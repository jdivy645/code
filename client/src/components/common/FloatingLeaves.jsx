const LEAF_PATH = 'M11 20A7 7 0 0 1 4 13c0-6 5-9 11-11 0 7-1 14-4 18Z M2 22 17 7';

const LEAVES = Array.from({ length: 14 }).map((_, i) => {
  const seed = (i + 1) * 7.13;
  const y = ((seed * 17) % 90) + 5;          // 5–95 % vertical
  const size = 18 + ((seed * 11) % 26);      // 18–44 px
  const dur = 18 + ((seed * 13) % 28);       // 18–46 s
  const delay = (seed * 1.7) % 24;
  const hue = i % 3 === 0 ? '#2F7D32' : i % 3 === 1 ? '#06402B' : '#A7B77A';
  const opacity = 0.35 + ((seed * 0.07) % 0.4);
  return { i, y, size, dur, delay, hue, opacity };
});

export default function FloatingLeaves({ density = 1 }) {
  const list = density === 1 ? LEAVES : LEAVES.slice(0, Math.max(4, Math.floor(LEAVES.length * density)));
  return (
    <div className="leaves-layer" aria-hidden="true">
      {list.map((l) => (
        <svg
          key={l.i}
          className="leaf"
          viewBox="0 0 24 24"
          fill="none"
          stroke={l.hue}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            '--leaf-y': `${l.y}%`,
            '--leaf-size': `${l.size}px`,
            '--leaf-dur': `${l.dur}s`,
            '--leaf-delay': `${l.delay}s`,
            opacity: l.opacity,
          }}
        >
          <path d={LEAF_PATH.split(' M')[0]} />
          <path d={`M${LEAF_PATH.split(' M')[1]}`} />
        </svg>
      ))}
    </div>
  );
}
