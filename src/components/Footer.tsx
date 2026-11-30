import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore Tasks' },
  { to: '/favourites', label: 'Favourites' },
  { to: '/about', label: 'About & Research' },
];

function Footer() {
  return (
    <footer className="border-t-2 border-[var(--color-border)] bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Branding */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)] text-white">
                <Compass className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-[var(--color-text-primary)]">
                One Student, Seven Portals
              </span>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-sm">
              A task-first student navigation guide for Lovely Professional University. Students choose their everyday task, not the technical portal.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] mb-4">
              Navigation Shortcuts
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-base text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] mb-4">
              University Scope Disclaimer
            </h4>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-3">
              This website is an independent Human-Computer Interaction navigation guide and is not a replacement for LPU's official portals.
            </p>
            <p className="text-xs text-[var(--color-text-secondary)]/80 leading-relaxed">
              Portal links are unverified guide links. Never enter university passwords on untrusted third-party domains.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-[var(--color-text-secondary)] gap-4">
          <p>© {new Date().getFullYear()} One Student, Seven Portals — Built for LPU First-Year Students</p>
          <p className="text-[var(--color-primary)] font-semibold">Human-Computer Interaction (HCI) Course Project</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
