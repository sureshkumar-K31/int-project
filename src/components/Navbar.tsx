import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Compass, Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore All Tasks' },
  { to: '/favourites', label: 'Favourites' },
  { to: '/about', label: 'About Project' },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-base lg:text-lg font-bold transition-all px-4 py-2.5 rounded-xl ${
      isActive
        ? 'text-[var(--color-primary)] bg-[var(--color-primary-light)]/80 font-black'
        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-gray-100/80'
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b-2 border-[var(--color-border)] shadow-xs w-full">
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex h-22 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-4 shrink-0 group">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-white shadow-sm group-hover:scale-105 transition-transform">
              <Compass className="h-7 w-7" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-xl sm:text-2xl font-black text-[var(--color-text-primary)] tracking-tight">
                  One Student, Seven Portals
                </span>
                <span className="rounded-lg bg-[var(--color-primary-light)] px-2.5 py-0.5 text-xs font-black text-[var(--color-primary)]">
                  LPU
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] font-semibold">
                Task-First University Navigation Guide
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
                {link.label}
              </NavLink>
            ))}

            <Link
              to="/explore"
              className="ml-3 inline-flex items-center gap-2 rounded-2xl bg-[var(--color-primary)] px-6 py-3 text-base font-black text-white shadow-md hover:bg-[var(--color-primary-dark)] hover:shadow-lg transition-all cursor-pointer"
            >
              Find Any Task
              <ArrowUpRight className="h-5 w-5" />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-2xl text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] transition-colors border-2 border-[var(--color-border)]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t-2 border-[var(--color-border)] bg-white px-6 py-6 shadow-xl">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-5 py-3.5 rounded-2xl text-lg font-bold ${
                    isActive
                      ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)] font-black'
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
              className="mt-3 text-center rounded-2xl bg-[var(--color-primary)] px-6 py-4 text-lg font-black text-white shadow-md"
            >
              Explore All University Tasks
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
