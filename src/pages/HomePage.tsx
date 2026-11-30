import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  ExternalLink,
  GraduationCap,
  CreditCard,
  BookOpen,
  Building2,
  Headphones,
  Briefcase,
  Library,
  type LucideIcon,
  CheckCircle2,
  Globe2,
} from 'lucide-react';
import { categories, getPopularServices, getServicesByCategory, majorPortals } from '../data/services';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { useFavourites } from '../hooks/useFavourites';
import SearchBar from '../components/SearchBar';
import ServiceCard from '../components/ServiceCard';
import RecentlyViewed from '../components/RecentlyViewed';
import type { ServiceCategory } from '../types';

const quickTags = ['Check Attendance', 'Pay Fees', 'Course Registration', 'RMS Grievance', 'LMS Notes', 'Book a Slot', 'Placement Drives'];

const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  CreditCard,
  BookOpen,
  Building2,
  Headphones,
  Briefcase,
  Library,
};

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'Choose Your Task',
    description: 'Search what you need using everyday student words like "attendance", "fees", or "marks".',
  },
  {
    icon: ArrowRight,
    step: '02',
    title: 'Get Recommended Portal',
    description: 'We point you to the exact university portal among the 7 systems with clear rationale.',
  },
  {
    icon: ExternalLink,
    step: '03',
    title: 'Navigate Confidently',
    description: 'Follow step-by-step instructions and launch the destination portal without hesitation.',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const { recentIds, clearRecent } = useRecentlyViewed();
  const { toggleFavourite, isFavourite } = useFavourites();
  const popular = getPopularServices();

  const handleSearchSubmit = (query: string) => {
    if (query.trim()) {
      navigate(`/explore?q=${encodeURIComponent(query.trim())}`);
    } else {
      navigate('/explore');
    }
  };

  const handleTagClick = (tag: string) => {
    navigate(`/explore?q=${encodeURIComponent(tag)}`);
  };

  const handleCategoryClick = (categoryId: ServiceCategory) => {
    navigate(`/explore?category=${categoryId}`);
  };

  const handlePortalClick = (portalName: string) => {
    navigate(`/explore?q=${encodeURIComponent(portalName)}`);
  };

  const handleServiceClick = (id: string) => {
    navigate(`/service/${id}`);
  };

  return (
    <div className="min-h-screen w-full">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[var(--color-primary-light)]/40 via-[var(--color-surface)] to-white border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-5xl px-4 pb-16 pt-12 text-center sm:px-6 sm:pt-16 sm:pb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-3.5 py-1 text-xs font-semibold text-[var(--color-primary)] shadow-2xs mb-5">
            <span className="flex h-2 w-2 rounded-full bg-[var(--color-primary)] animate-pulse"></span>
            Lovely Professional University — Navigation Across 7 Major Portals
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--color-text-primary)] leading-[1.15]">
            Choose your task, <br className="hidden sm:inline" />
            <span className="text-[var(--color-primary)]">not the portal.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--color-text-secondary)] font-normal">
            First year at LPU? Don't waste time guessing across the 7 major university platforms. Tell us what you want to do, and we'll point you to the right place instantly.
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-2xl sm:max-w-3xl mx-auto">
            <SearchBar
              variant="hero"
              query={searchQuery}
              onQueryChange={setSearchQuery}
              onSearch={handleSearchSubmit}
              placeholder="What do you want to do? (e.g. check attendance, pay semester fees, LMS notes)..."
            />
          </div>

          {/* Quick Search Chips */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-[var(--color-text-secondary)]">
            <span className="font-semibold text-[var(--color-text-primary)]">Common tasks:</span>
            {quickTags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                className="rounded-lg border border-[var(--color-border)] bg-white px-3 py-1 text-xs font-medium text-[var(--color-text-primary)] transition-all hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]/40 cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Viewed */}
      {recentIds.length > 0 && (
        <section className="w-full bg-white border-b border-[var(--color-border)] py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RecentlyViewed
              recentIds={recentIds}
              onSelectService={handleServiceClick}
              onClear={clearRecent}
            />
          </div>
        </section>
      )}

      {/* THE 7 MAJOR PORTALS SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-light)] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] mb-2.5">
            <Globe2 className="h-3.5 w-3.5" />
            The 7 Major Portals of LPU
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-text-primary)] tracking-tight">
            Seven Portals. One Starting Point.
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
            University services are distributed across 7 distinct platforms. Click any portal below to discover every task and service managed on that platform.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {majorPortals.map((portal, index) => {
            const Icon = iconMap[portal.icon] || Globe2;
            return (
              <div
                key={portal.id}
                onClick={() => handlePortalClick(portal.name)}
                className="group relative flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-2xs hover:border-[var(--color-primary)] hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-primary-light)] text-[var(--color-primary)] group-hover:scale-105 transition-transform">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[var(--color-text-secondary)]/50">
                        #{index + 1}
                      </span>
                      <span className="rounded-full bg-[var(--color-primary-light)] px-2.5 py-0.5 text-xs font-bold text-[var(--color-primary)]">
                        {portal.badge}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                    {portal.name}
                  </h3>
                  <p className="text-xs font-bold text-[var(--color-primary)] mt-0.5 mb-2">
                    {portal.fullName}
                  </p>

                  <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">
                    {portal.shortDesc}
                  </p>

                  <ul className="space-y-1.5 border-t border-[var(--color-border)]/70 pt-3.5 mb-4">
                    {portal.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)] shrink-0"></span>
                        <span className="line-clamp-1">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-3.5 border-t border-[var(--color-border)] text-xs font-bold text-[var(--color-primary)] group-hover:text-[var(--color-primary-dark)]">
                  <span>Explore portal tasks</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular Everyday Tasks */}
      <section className="w-full bg-[var(--color-surface)] border-y border-[var(--color-border)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] mb-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Frequently Accessed
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] tracking-tight">
                Popular Everyday Tasks
              </h2>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                Key tasks across attendance, fees, LMS, RMS grievances, library, and placement
              </p>
            </div>
            <button
              onClick={() => navigate('/explore')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] transition-colors cursor-pointer"
            >
              View all 19 services
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onSelect={handleServiceClick}
                onToggleFavourite={toggleFavourite}
                isFavourite={isFavourite(service.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Functional Category */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] tracking-tight">
            Browse by Functional Category
          </h2>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
            Explore university services grouped logically by what you are trying to accomplish
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const count = getServicesByCategory(cat.id).length;
            const Icon = iconMap[cat.icon];
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className="group rounded-2xl border border-[var(--color-border)] bg-white p-6 text-left transition-all duration-200 hover:border-[var(--color-primary)] hover:shadow-md cursor-pointer"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary-light)] text-[var(--color-primary)] transition-transform group-hover:scale-105">
                  {Icon ? <Icon className="h-6 w-6" /> : null}
                </div>
                <h3 className="text-lg font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                  {cat.label}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {cat.description}
                </p>
                <div className="mt-4 flex items-center justify-between pt-3.5 border-t border-[var(--color-border)]/70">
                  <span className="text-xs font-bold text-[var(--color-primary)]">
                    {count} {count === 1 ? 'task available' : 'tasks available'}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--color-text-secondary)] group-hover:translate-x-1 group-hover:text-[var(--color-primary)] transition-all" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="w-full bg-[var(--color-surface)] border-t border-[var(--color-border)] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] mb-1.5">
              Simplicity First
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] tracking-tight">
              How One Student, Seven Portals Works
            </h2>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              Designed directly to eliminate the 4.2-minute hesitation barrier found in user shadowing sessions
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((item) => (
              <div
                key={item.title}
                className="relative flex flex-col items-start bg-white rounded-2xl border border-[var(--color-border)] p-6 shadow-2xs"
              >
                <div className="flex items-center justify-between w-full mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <span className="text-2xl font-black text-[var(--color-border)]">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[var(--color-text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--color-text-secondary)] font-normal">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Quick CTA banner */}
          <div className="mt-12 rounded-2xl bg-[var(--color-primary)] px-6 py-8 text-white sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight">Ready to find what you need?</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[var(--color-primary-light)]/90 max-w-xl font-normal">
                Browse our complete task catalog across all 7 major Lovely Professional University platforms.
              </p>
            </div>
            <button
              onClick={() => navigate('/explore')}
              className="shrink-0 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[var(--color-primary-dark)] hover:bg-[var(--color-primary-light)] transition-all shadow-xs cursor-pointer"
            >
              Explore All Tasks
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
