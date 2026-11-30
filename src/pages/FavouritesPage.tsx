import { useNavigate, Link } from 'react-router-dom';
import { Heart, Trash2, ArrowRight } from 'lucide-react';
import { useFavourites } from '../hooks/useFavourites';
import { getServiceById } from '../data/services';
import ServiceCard from '../components/ServiceCard';

export default function FavouritesPage() {
  const navigate = useNavigate();
  const { favourites, toggleFavourite, isFavourite } = useFavourites();

  const favouriteServices = favourites
    .map((id) => getServiceById(id))
    .filter((s): s is NonNullable<typeof s> => s !== undefined);

  const handleServiceClick = (id: string) => {
    navigate(`/service/${id}`);
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to remove all saved favourites?')) {
      favourites.forEach((id) => toggleFavourite(id));
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-surface)] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--color-primary)] mb-2">
              <Heart className="h-4 w-4" />
              Saved Shortcuts
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[var(--color-text-primary)]">
              Your Favourites
            </h1>
            <p className="mt-2 text-base sm:text-lg text-[var(--color-text-secondary)]">
              Quick access to your most frequently used Lovely Professional University tasks
            </p>
          </div>

          {favouriteServices.length > 0 && (
            <button
              onClick={handleClearAll}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[var(--color-border)] bg-white px-4 py-2.5 text-sm font-bold text-[var(--color-text-secondary)] hover:text-rose-600 hover:border-rose-300 transition-colors self-start sm:self-auto cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              Clear all favourites
            </button>
          )}
        </div>

        {/* Content */}
        {favouriteServices.length === 0 ? (
          <div className="rounded-3xl border-2 border-[var(--color-border)] bg-white p-14 sm:p-20 text-center shadow-xs">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-primary-light)] text-[var(--color-primary)] mb-5">
              <Heart className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold text-[var(--color-text-primary)]">
              No favourites saved yet
            </h3>
            <p className="mx-auto mt-3 max-w-md text-base text-[var(--color-text-secondary)] leading-relaxed">
              When exploring university tasks, tap the heart icon on any card to save it here for fast one-tap access.
            </p>
            <div className="mt-8">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-2xl bg-[var(--color-primary)] px-8 py-3.5 text-base font-bold text-white hover:bg-[var(--color-primary-dark)] transition-colors shadow-md cursor-pointer"
              >
                Explore Services
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-sm text-[var(--color-text-secondary)] font-medium mb-6">
              Showing {favouriteServices.length} saved {favouriteServices.length === 1 ? 'task' : 'tasks'} (stored locally on your device)
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {favouriteServices.map((service) => (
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
        )}
      </div>
    </div>
  );
}
