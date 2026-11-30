import { Heart, ChevronRight } from 'lucide-react';
import type { Service } from '../types';

interface SearchResultsProps {
  results: Service[];
  query: string;
  onSelectService?: (id: string) => void;
  onServiceClick?: (id: string) => void;
  onToggleFavourite?: (id: string) => void;
  isFavourite?: (id: string) => boolean;
}

const categoryColors: Record<string, string> = {
  academic: 'bg-blue-50 text-blue-700 border-blue-200',
  fees: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  learning: 'bg-amber-50 text-amber-700 border-amber-200',
  'university-services': 'bg-purple-50 text-purple-700 border-purple-200',
  'student-services': 'bg-indigo-50 text-indigo-700 border-indigo-200',
};

function formatCategory(cat: string): string {
  return cat
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function SearchResults({
  results,
  query,
  onSelectService,
  onServiceClick,
  onToggleFavourite,
  isFavourite,
}: SearchResultsProps) {
  const handleSelect = (id: string) => {
    if (onSelectService) onSelectService(id);
    else if (onServiceClick) onServiceClick(id);
  };

  if (results.length === 0 && query.trim().length > 0) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border-2 border-[var(--color-border)] p-10 shadow-xs">
        <p className="text-xl font-bold text-[var(--color-text-primary)]">
          No services found for '{query}'
        </p>
        <p className="text-base text-[var(--color-text-secondary)] mt-2 max-w-lg mx-auto leading-relaxed">
          Try searching for keywords like "attendance", "fees", "registration", "exams", or portal names like "UMS", "LMS", "RMS", or "Library".
        </p>
      </div>
    );
  }

  if (results.length === 0) return null;

  return (
    <div>
      <div className="border-2 border-[var(--color-border)] rounded-2xl bg-white divide-y-2 divide-[var(--color-border)] overflow-hidden shadow-xs">
        {results.map((service) => {
          const fav = isFavourite ? isFavourite(service.id) : false;
          const colorClass = categoryColors[service.category] ?? 'bg-gray-50 text-gray-700 border-gray-200';

          return (
            <div
              key={service.id}
              className="flex items-center justify-between gap-5 px-6 sm:px-8 py-5 sm:py-6 hover:bg-[var(--color-surface)] transition-colors cursor-pointer group"
              onClick={() => handleSelect(service.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleSelect(service.id);
                }
              }}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1.5">
                  <h3 className="text-lg sm:text-xl font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                    {service.name}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[var(--color-text-secondary)] line-clamp-1 mb-3">
                  {service.description}
                </p>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs sm:text-sm font-semibold border ${colorClass}`}
                  >
                    {formatCategory(service.category)}
                  </span>
                  <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)] text-xs sm:text-sm font-bold">
                    Recommended Portal: <span className="font-extrabold">{service.portal.name}</span>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {onToggleFavourite && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavourite(service.id);
                    }}
                    className={`p-2.5 rounded-xl transition-colors ${
                      fav
                        ? 'text-rose-500 bg-rose-50'
                        : 'text-[var(--color-text-secondary)]/30 hover:text-rose-500 hover:bg-rose-50'
                    }`}
                    aria-label={fav ? 'Remove from favourites' : 'Add to favourites'}
                  >
                    <Heart className="h-5 w-5" fill={fav ? 'currentColor' : 'none'} />
                  </button>
                )}
                <div className="p-2 text-[var(--color-text-secondary)]/40 group-hover:text-[var(--color-primary)] transition-colors">
                  <ChevronRight className="h-6 w-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SearchResults;
