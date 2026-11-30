import { Heart } from 'lucide-react';
import type { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  onSelect?: (id: string) => void;
  onClick?: (id: string) => void;
  onToggleFavourite?: (id: string) => void;
  isFavourite?: boolean;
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

function ServiceCard({ service, onSelect, onClick, onToggleFavourite, isFavourite = false }: ServiceCardProps) {
  const colorClass = categoryColors[service.category] ?? 'bg-gray-50 text-gray-700 border-gray-200';
  const handleSelect = () => {
    if (onSelect) onSelect(service.id);
    else if (onClick) onClick(service.id);
  };

  return (
    <div
      className="group relative bg-white border-2 border-[var(--color-border)] rounded-2xl p-6 sm:p-7 cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-[var(--color-primary)]/70 flex flex-col justify-between"
      onClick={handleSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleSelect();
        }
      }}
    >
      <div>
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-lg sm:text-xl font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors pr-2 leading-snug">
            {service.name}
          </h3>
          {onToggleFavourite && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavourite(service.id);
              }}
              className={`p-2 rounded-xl transition-colors shrink-0 ${
                isFavourite
                  ? 'text-rose-500 bg-rose-50'
                  : 'text-[var(--color-text-secondary)]/40 hover:text-rose-500 hover:bg-rose-50'
              }`}
              aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
            >
              <Heart className="h-5 w-5" fill={isFavourite ? 'currentColor' : 'none'} />
            </button>
          )}
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base text-[var(--color-text-secondary)] line-clamp-2 leading-relaxed mb-6">
          {service.description}
        </p>
      </div>

      {/* Badges footer */}
      <div className="flex items-center gap-2 flex-wrap pt-4 border-t border-[var(--color-border)]">
        <span
          className={`inline-block px-3 py-1 rounded-full text-xs sm:text-sm font-semibold border ${colorClass}`}
        >
          {formatCategory(service.category)}
        </span>
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)] text-xs sm:text-sm font-bold">
          Portal: {service.portal.name}
        </span>
      </div>
    </div>
  );
}

export default ServiceCard;
