import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../../assets/logo.jpeg';

const links = [
  { to: '/', label: 'Home' },
  { to: '/calculator', label: 'Calculator' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/certificates', label: 'Certificates' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-cream/85 border-b border-[rgba(6,64,43,0.08)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 grid grid-cols-2 lg:grid-cols-3 items-center gap-4">
          {/* LEFT — circular logo + RSPCB title */}
          <Link to="/" className="group flex items-center gap-3 min-w-0 w-fit">
            <span className="w-11 h-11 rounded-full overflow-hidden shrink-0">
              <img
                src={logo}
                alt="RSPCB logo"
                className="w-full h-full object-cover"
              />
            </span>
            <div className="leading-tight hidden sm:block min-w-0">
              <div className="text-base lg:text-lg font-extrabold tracking-tight text-primary-deep">
                RSPCB
              </div>
              <div className="text-xs text-textMuted -mt-0.5">
                Carbon calculator
              </div>
            </div>
          </Link>

          {/* CENTER — tabs (desktop) */}
          <nav className="hidden lg:flex items-center justify-center gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-primary text-cream shadow-soft'
                      : 'text-textDark hover:bg-sand/70'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          {/* RIGHT — crafted-by stack */}
          <div className="hidden lg:flex items-center justify-end">
            <div className="flex flex-col items-end leading-tight">
              <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-textMuted">
                Crafted by
              </span>
              <span className="text-lg font-extrabold tracking-tight text-primary-deep">
                Digital Hammerr
              </span>
            </div>
          </div>

          {/* Mobile right cluster (compact crafted-by + hamburger) */}
          <div className="lg:hidden flex items-center justify-end gap-2">
            <div className="hidden sm:flex flex-col items-end leading-tight">
              <span className="text-[9px] font-semibold tracking-[0.18em] uppercase text-textMuted">
                Crafted by
              </span>
              <span className="text-sm font-extrabold tracking-tight text-primary-deep">
                Digital Hammerr
              </span>
            </div>
            <button
              onClick={() => setOpen((v) => !v)}
              className="p-2 rounded-full hover:bg-sand/70"
              aria-label="Toggle menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden pb-4 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-semibold ${
                    isActive ? 'bg-primary text-cream' : 'text-textDark hover:bg-sand/70'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="sm:hidden mt-2 flex flex-col items-start leading-tight w-fit">
              <span className="text-[9px] font-semibold tracking-[0.18em] uppercase text-textMuted">
                Crafted by
              </span>
              <span className="text-sm font-extrabold tracking-tight text-primary-deep">
                Digital Hammerr
              </span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
