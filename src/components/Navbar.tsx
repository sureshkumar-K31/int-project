import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Compass, Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/favourites', label: 'Favourites' },
  { to: '/about', label: 'About' },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold whitespace-nowrap transition-colors px-3.5 py-1.5 rounded-lg ${
      isActive
        ? 'text-[var(--color-primary)] bg-[var(--color-primary-light)] font-bold'
        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-gray-100/70'
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[var(--color-border)] shadow-2xs w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-primary)] text-white shadow-2xs group-hover:scale-105 transition-transform">
              <Compass className="h-5 w-5" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-bold text-[var(--color-text-primary)] tracking-tight">
                One Student, Seven Portals
              </span>
              <span className="rounded-md bg-[var(--color-primary-light)] px-2 py-0.5 text-[11px] font-bold text-[var(--color-primary)]">
                LPU
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
                {link.label}
              </NavLink>
            ))}

            <Link
              to="/explore"
              className="ml-2 inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-[var(--color-primary-dark)] transition-all cursor-pointer whitespace-nowrap"
            >
              Find Task
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] transition-colors border border-[var(--color-border)]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--color-border)] bg-white px-4 py-4 shadow-lg">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                    isActive
                      ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)] font-bold'
                      : 'text-[var(--color-text-primary)] hover:bg-gray-50'
                  }`
                }
                end={link.to === '/'}
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/explore"
              onClick={() => setMobileOpen(false)}
              className="mt-2 text-center rounded-xl bg-[var(--color-primary)] px-4 py-2.5 text-sm font-bold text-white shadow-xs"
            >
              Find Any Task
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
