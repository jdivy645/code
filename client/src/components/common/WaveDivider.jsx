export default function WaveDivider({ flip = false, color = '#FFFDF1', from = '#E4DFB5' }) {
  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden leading-none -mb-px"
      style={{ background: from, transform: flip ? 'scaleY(-1)' : 'none' }}
    >
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="w-full h-12 sm:h-16 lg:h-20 block"
      >
        <path
          d="M0,40 C240,90 480,0 720,40 C960,80 1200,20 1440,60 L1440,100 L0,100 Z"
          fill={color}
        />
        <path
          d="M0,60 C240,30 480,80 720,55 C960,30 1200,90 1440,55 L1440,100 L0,100 Z"
          fill={color}
          opacity="0.55"
        />
      </svg>
    </div>
  );
}
