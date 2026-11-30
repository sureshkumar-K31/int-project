import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  services,
  categories,
  majorPortals,
  searchServices,
  getServicesByCategory,
} from '../data/services';
import type { ServiceCategory } from '../types';
import SearchBar from '../components/SearchBar';
import SearchResults from '../components/SearchResults';
import CategoryFilter from '../components/CategoryFilter';
import CategorySection from '../components/CategorySection';
import ServiceCard from '../components/ServiceCard';
import { useFavourites } from '../hooks/useFavourites';
import { Layers, Sparkles, Globe2 } from 'lucide-react';

export default function ExplorePage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { toggleFavourite, isFavourite } = useFavourites();

  const queryParam = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') as ServiceCategory | null;

  const [query, setQuery] = useState(queryParam);

  // Sync internal state when URL changes
  useEffect(() => {
    setQuery(queryParam);
  }, [queryParam]);

  const handleSearchSubmit = useCallback(
    (newQuery: string) => {
      const nextParams = new URLSearchParams(searchParams);
      if (newQuery.trim()) {
        nextParams.set('q', newQuery.trim());
      } else {
        nextParams.delete('q');
      }
      setSearchParams(nextParams, { replace: true });
    },
    [searchParams, setSearchParams],
  );

  const handleQueryChange = (val: string) => {
    setQuery(val);
    const nextParams = new URLSearchParams(searchParams);
    if (val.trim()) {
      nextParams.set('q', val.trim());
    } else {
      nextParams.delete('q');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleCategorySelect = useCallback(
    (cat: string | null) => {
      const nextParams = new URLSearchParams(searchParams);
      if (cat) {
        nextParams.set('category', cat);
      } else {
        nextParams.delete('category');
      }
      setSearchParams(nextParams);
    },
    [searchParams, setSearchParams],
  );

  const handlePortalFilter = (portalName: string) => {
    handleQueryChange(portalName);
  };

  const handleServiceClick = (id: string) => {
    navigate(`/service/${id}`);
  };

  // Compute search results or category results
  const isSearching = query.trim().length > 0;
  const isCategorySelected = !!categoryParam;

  const searchResults = useMemo(() => {
    if (!isSearching) return [];
    return searchServices(query);
  }, [isSearching, query]);

  const activeCategoryServices = useMemo(() => {
    if (!categoryParam) return [];
    return getServicesByCategory(categoryParam);
  }, [categoryParam]);

  const activeCategoryInfo = useMemo(() => {
    if (!categoryParam) return null;
    return categories.find((c) => c.id === categoryParam) || null;
  }, [categoryParam]);

  return (
    <div className="min-h-screen bg-[var(--color-surface)] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--color-primary)] mb-2">
            <Layers className="h-4 w-4" />
            University Services Directory
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[var(--color-text-primary)]">
            Explore University Tasks
          </h1>
          <p className="mt-2 text-base sm:text-lg text-[var(--color-text-secondary)]">
            Search 19+ services across the 7 major university portals (UMS, LMS, RMS, Fees, Placement, Library, Hostel)
          </p>
        </div>

        {/* Search Bar & Filters Card */}
        <div className="rounded-3xl border-2 border-[var(--color-border)] bg-white p-7 sm:p-10 shadow-xs mb-10">
          <div className="mb-8 max-w-3xl">
            <label className="block text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-2.5">
              Search by Task, Keyword, or Portal Name
            </label>
            <SearchBar
              query={query}
              onQueryChange={handleQueryChange}
              onSearch={handleSearchSubmit}
              placeholder="Search e.g. Attendance, Fees, LMS, RMS ticket, Exam Slot, Placement..."
              variant="compact"
            />
          </div>

          {/* Filter by the 7 Portals */}
          <div className="mb-6 pb-6 border-b-2 border-[var(--color-border)]">
            <div className="flex items-center justify-between mb-3">
              <label className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--color-primary)]">
                <Globe2 className="h-4 w-4" />
                Filter by the 7 Major Portals
              </label>
              {query.trim().length > 0 && (
                <button
                  onClick={() => handleQueryChange('')}
                  className="text-xs sm:text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] font-semibold cursor-pointer"
                >
                  Clear filter
                </button>
              )}
            </div>
            <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide flex-wrap">
              {majorPortals.map((p) => {
                const isActive = query.toLowerCase() === p.name.toLowerCase();
                return (
                  <button
                    key={p.id}
                    onClick={() => handlePortalFilter(isActive ? '' : p.name)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[var(--color-primary)] text-white shadow-xs'
                        : 'border-2 border-[var(--color-border)] bg-white text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
                    }`}
                  >
                    <span>{p.name}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-700'}`}>
                      {p.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-3">
              Filter by Functional Category
            </label>
            <CategoryFilter
              selectedCategory={categoryParam}
              onSelectCategory={handleCategorySelect}
            />
          </div>
        </div>

        {/* Content Area */}
        <div>
          {isSearching ? (
            /* Search Results */
            <div>
              <div className="mb-6 flex items-center justify-between">
                <p className="text-base sm:text-lg text-[var(--color-text-secondary)]">
                  Found <span className="font-bold text-[var(--color-text-primary)]">{searchResults.length}</span>{' '}
                  matching {searchResults.length === 1 ? 'task' : 'tasks'} for "{query}"
                </p>
                <button
                  onClick={() => handleQueryChange('')}
                  className="text-sm font-bold text-[var(--color-primary)] hover:underline cursor-pointer"
                >
                  Clear search
                </button>
              </div>
              <SearchResults
                results={searchResults}
                query={query}
                onSelectService={handleServiceClick}
                onToggleFavourite={toggleFavourite}
                isFavourite={isFavourite}
              />
            </div>
          ) : isCategorySelected && activeCategoryInfo ? (
            /* Filtered by Category */
            <div>
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-[var(--color-text-primary)]">
                    {activeCategoryInfo.label}
                  </h2>
                  <p className="text-base text-[var(--color-text-secondary)] mt-1">
                    {activeCategoryInfo.description} ({activeCategoryServices.length} tasks)
                  </p>
                </div>
                <button
                  onClick={() => handleCategorySelect(null)}
                  className="text-sm font-bold text-[var(--color-primary)] hover:underline cursor-pointer"
                >
                  Show all categories
                </button>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {activeCategoryServices.map((service) => (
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
          ) : (
            /* All Categories Overview */
            <div>
              <div className="mb-8 flex items-center justify-between border-b-2 border-[var(--color-border)] pb-4">
                <span className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-[var(--color-primary)]" />
                  All Available University Tasks ({services.length})
                </span>
                <span className="text-sm text-[var(--color-text-secondary)] font-medium">
                  Organized by domain
                </span>
              </div>

              <div className="space-y-6">
                {categories.map((cat) => {
                  const catServices = getServicesByCategory(cat.id);
                  if (catServices.length === 0) return null;
                  return (
                    <CategorySection
                      key={cat.id}
                      category={cat}
                      services={catServices}
                      onSelectService={handleServiceClick}
                      onToggleFavourite={toggleFavourite}
                      isFavourite={isFavourite}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
