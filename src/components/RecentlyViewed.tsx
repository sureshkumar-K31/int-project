import { Clock, X } from 'lucide-react';
import { getServiceById } from '../data/services';

interface RecentlyViewedProps {
  recentIds: string[];
  onSelectService: (id: string) => void;
  onClear: () => void;
}

export default function RecentlyViewed({
  recentIds,
  onSelectService,
  onClear,
}: RecentlyViewedProps) {
  if (recentIds.length === 0) return null;

  const recentServices = recentIds
    .map((id) => getServiceById(id))
    .filter(Boolean);

  if (recentServices.length === 0) return null;

  return (
    <section className="mb-8">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-[var(--color-text-secondary)]" />
          <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
            Recently Viewed
          </h3>
        </div>
        <button
          onClick={onClear}
          className="flex items-center gap-1 rounded-md px-2 py-1 text-xs text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
        >
          <X className="h-3 w-3" />
          Clear
        </button>
      </div>

      {/* Horizontal scroll row */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {recentServices.map((service) => {
          if (!service) return null;
          return (
            <button
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="flex min-w-[180px] shrink-0 flex-col gap-1 rounded-xl border border-[var(--color-border)] bg-white px-4 py-3 text-left transition-all duration-200 hover:border-[var(--color-primary)] hover:shadow-sm"
            >
              <span className="text-sm font-medium text-[var(--color-text-primary)] line-clamp-1">
                {service.name}
              </span>
              <span className="text-xs text-[var(--color-text-secondary)]">
                {service.portal.name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
