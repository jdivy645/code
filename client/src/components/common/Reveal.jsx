import { useReveal } from '../../hooks/useReveal.js';

export default function Reveal({ as: As = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useReveal();
  return (
    <As
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${className}`}
      {...rest}
    >
      {children}
    </As>
  );
}
