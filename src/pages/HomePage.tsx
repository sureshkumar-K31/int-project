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

const quickTags = ['Check Attendance', 'Pay Semester Fees', 'Course Registration', 'RMS Grievance', 'LMS Notes', 'Book a Slot', 'Placement Drives'];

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
    description: 'Search what you need using everyday student words like "marks", "attendance", or "fee receipt".',
  },
  {
    icon: ArrowRight,
    step: '02',
    title: 'Get Recommended Portal',
    description: 'We point you to the exact university portal among the 7 systems, with clear explanations and feature lists.',
  },
  {
    icon: ExternalLink,
    step: '03',
    title: 'Navigate Confidently',
    description: 'Follow step-by-step instructions and launch the destination portal directly without hesitation.',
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
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[var(--color-primary-light)]/60 via-[var(--color-surface)] to-white border-b-2 border-[var(--color-border)]">
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pb-24 pt-20 text-center sm:pt-28 sm:pb-32">
          <div className="inline-flex items-center gap-2.5 rounded-full border-2 border-[var(--color-border)] bg-white px-5 py-2 text-sm sm:text-base font-bold text-[var(--color-primary)] shadow-xs mb-8">
            <span className="flex h-3 w-3 rounded-full bg-[var(--color-primary)] animate-pulse"></span>
            Lovely Professional University — Navigation Across 7 Major Portals
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-[var(--color-text-primary)] leading-[1.08]">
            Choose your task, <br className="hidden sm:inline" />
            <span className="text-[var(--color-primary)]">not the portal.</span>
          </h1>

          <p className="mx-auto mt-6 sm:mt-8 max-w-4xl text-xl sm:text-2xl lg:text-3xl leading-relaxed text-[var(--color-text-secondary)] font-normal">
            First year at LPU? Don't waste time guessing across the 7 major university platforms. Tell us what you want to do, and we'll point you to the right place instantly.
          </p>

          {/* Prominent Hero Search Bar */}
          <div className="mt-12 sm:mt-14 max-w-5xl mx-auto">
            <SearchBar
              variant="hero"
              query={searchQuery}
              onQueryChange={setSearchQuery}
              onSearch={handleSearchSubmit}
              placeholder="What do you want to do? (e.g. check attendance, pay semester fees, LMS notes, RMS ticket)..."
            />
          </div>

          {/* Quick Search Chips */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 text-base text-[var(--color-text-secondary)]">
            <span className="font-bold text-[var(--color-text-primary)]">Common tasks:</span>
            {quickTags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                className="rounded-2xl border-2 border-[var(--color-border)] bg-white px-5 py-2 text-sm sm:text-base font-bold text-[var(--color-text-primary)] transition-all hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]/50 hover:shadow-sm cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Viewed */}
      {recentIds.length > 0 && (
        <section className="w-full bg-white border-b-2 border-[var(--color-border)] py-10">
          <div className="w-full max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16">
            <RecentlyViewed
              recentIds={recentIds}
              onSelectService={handleServiceClick}
              onClear={clearRecent}
            />
          </div>
        </section>
      )}

      {/* THE 7 MAJOR PORTALS SECTION */}
      <section className="w-full max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 py-24 sm:py-28">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary-light)] px-5 py-2 text-sm font-bold uppercase tracking-wider text-[var(--color-primary)] mb-4">
            <Globe2 className="h-5 w-5" />
            The 7 Major Portals of LPU
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[var(--color-text-primary)] tracking-tight">
            Seven Portals. One Starting Point.
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-[var(--color-text-secondary)] leading-relaxed">
            University services are distributed across 7 distinct platforms. Click any portal below to discover every task and service managed on that platform.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {majorPortals.map((portal, index) => {
            const Icon = iconMap[portal.icon] || Globe2;
            return (
              <div
                key={portal.id}
                onClick={() => handlePortalClick(portal.name)}
                className="group relative flex flex-col justify-between rounded-3xl border-2 border-[var(--color-border)] bg-white p-8 sm:p-9 shadow-sm hover:border-[var(--color-primary)] hover:shadow-2xl transition-all duration-200 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-primary-light)] text-[var(--color-primary)] group-hover:scale-105 transition-transform shadow-xs">
                      <Icon className="h-8 w-8" />
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-black text-[var(--color-text-secondary)]/60">
                        #{index + 1}
                      </span>
                      <span className="rounded-full bg-[var(--color-primary-light)] px-3.5 py-1 text-xs sm:text-sm font-black text-[var(--color-primary)]">
                        {portal.badge}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                    {portal.name}
                  </h3>
                  <p className="text-sm sm:text-base font-bold text-[var(--color-primary)] mt-1 mb-3">
                    {portal.fullName}
                  </p>

                  <p className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6 font-normal">
                    {portal.shortDesc}
                  </p>

                  <ul className="space-y-2.5 border-t-2 border-[var(--color-border)] pt-5 mb-6">
                    {portal.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm sm:text-base text-[var(--color-text-secondary)]">
                        <span className="h-2 w-2 rounded-full bg-[var(--color-primary)] shrink-0"></span>
                        <span className="line-clamp-1 font-medium">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-5 border-t-2 border-[var(--color-border)] text-base font-bold text-[var(--color-primary)] group-hover:text-[var(--color-primary-dark)]">
                  <span>Explore portal tasks</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular Everyday Tasks */}
      <section className="w-full bg-[var(--color-surface)] border-y-2 border-[var(--color-border)] py-24 sm:py-28">
        <div className="w-full max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-black uppercase tracking-wider text-[var(--color-primary)] mb-2">
                <CheckCircle2 className="h-4 w-4" />
                Frequently Accessed
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-[var(--color-text-primary)] tracking-tight">
                Popular Everyday Tasks
              </h2>
              <p className="mt-2 text-lg sm:text-xl text-[var(--color-text-secondary)]">
                Key tasks across attendance, fees, LMS, RMS grievances, library, and placement
              </p>
            </div>
            <button
              onClick={() => navigate('/explore')}
              className="inline-flex items-center gap-2 text-lg font-bold text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] transition-colors cursor-pointer"
            >
              View all 19 services
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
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
      <section className="w-full max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 py-24 sm:py-28">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-[var(--color-text-primary)] tracking-tight">
            Browse by Functional Category
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-[var(--color-text-secondary)]">
            Explore university services grouped logically by what you are trying to accomplish
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const count = getServicesByCategory(cat.id).length;
            const Icon = iconMap[cat.icon];
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className="group rounded-3xl border-2 border-[var(--color-border)] bg-white p-8 sm:p-9 text-left transition-all duration-200 hover:border-[var(--color-primary)] hover:shadow-xl cursor-pointer"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-primary-light)] text-[var(--color-primary)] transition-transform group-hover:scale-105 shadow-xs">
                  {Icon ? <Icon className="h-8 w-8" /> : null}
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                  {cat.label}
                </h3>
                <p className="mt-2 text-base sm:text-lg text-[var(--color-text-secondary)] leading-relaxed font-normal">
                  {cat.description}
                </p>
                <div className="mt-6 flex items-center justify-between pt-5 border-t-2 border-[var(--color-border)]">
                  <span className="text-sm sm:text-base font-bold text-[var(--color-primary)]">
                    {count} {count === 1 ? 'task available' : 'tasks available'}
                  </span>
                  <ArrowRight className="h-5 w-5 text-[var(--color-text-secondary)] group-hover:translate-x-2 group-hover:text-[var(--color-primary)] transition-all" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="w-full bg-[var(--color-surface)] border-t-2 border-[var(--color-border)] py-24 sm:py-28">
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center max-w-4xl mx-auto mb-18">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-black uppercase tracking-wider text-[var(--color-primary)] mb-2">
              Simplicity First
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-[var(--color-text-primary)] tracking-tight">
              How One Student, Seven Portals Works
            </h2>
            <p className="mt-3 text-lg sm:text-xl text-[var(--color-text-secondary)]">
              Designed directly to eliminate the 4.2-minute hesitation barrier found in user shadowing sessions
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((item) => (
              <div
                key={item.title}
                className="relative flex flex-col items-start bg-white rounded-3xl border-2 border-[var(--color-border)] p-9 sm:p-10 shadow-sm"
              >
                <div className="flex items-center justify-between w-full mb-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                    <item.icon className="h-8 w-8" />
                  </div>
                  <span className="text-4xl font-black text-[var(--color-border)]">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-[var(--color-text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-base sm:text-lg leading-relaxed text-[var(--color-text-secondary)] font-normal">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Quick CTA banner */}
          <div className="mt-18 rounded-3xl bg-[var(--color-primary)] px-8 py-12 text-white sm:p-14 flex flex-col sm:flex-row items-center justify-between gap-8 shadow-2xl">
            <div>
              <h3 className="text-3xl sm:text-4xl font-black tracking-tight">Ready to find what you need?</h3>
              <p className="mt-3 text-lg sm:text-xl text-[var(--color-primary-light)]/90 max-w-2xl font-normal">
                Browse our complete task catalog across all 7 major Lovely Professional University platforms.
              </p>
            </div>
            <button
              onClick={() => navigate('/explore')}
              className="shrink-0 rounded-2xl bg-white px-9 py-4 text-lg font-black text-[var(--color-primary-dark)] hover:bg-[var(--color-primary-light)] transition-all shadow-md cursor-pointer"
            >
              Explore All Tasks
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
