import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  ListOrdered,
  Layers,
  Heart,
  ChevronRight,
} from 'lucide-react';
import { getServiceById } from '../data/services';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { useFavourites } from '../hooks/useFavourites';
import { useFeedback } from '../hooks/useFeedback';
import FeedbackForm from '../components/FeedbackForm';

const categoryBadges: Record<string, { label: string; color: string }> = {
  academic: { label: 'Academic', color: 'bg-blue-50 text-blue-700 border-blue-200' },
  fees: { label: 'Fees & Payments', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  learning: { label: 'Learning', color: 'bg-amber-50 text-amber-700 border-amber-200' },
  'university-services': { label: 'University Services', color: 'bg-purple-50 text-purple-700 border-purple-200' },
  'student-services': { label: 'Student Services', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
};

export default function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addRecent } = useRecentlyViewed();
  const { toggleFavourite, isFavourite } = useFavourites();
  const { submitFeedback, getFeedback } = useFeedback();

  const service = id ? getServiceById(id) : undefined;

  useEffect(() => {
    if (id && service) {
      addRecent(id);
      window.scrollTo(0, 0);
    }
  }, [id, service, addRecent]);

  if (!service) {
    return (
      <div className="min-h-screen bg-[var(--color-surface)] py-20">
        <div className="mx-auto max-w-xl px-4 text-center">
          <div className="rounded-3xl border-2 border-[var(--color-border)] bg-white p-10 shadow-xs">
            <h2 className="text-2xl font-black text-[var(--color-text-primary)]">
              Service Not Found
            </h2>
            <p className="mt-3 text-base text-[var(--color-text-secondary)]">
              The task you are looking for might have been moved or doesn't exist.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <button
                onClick={() => navigate('/explore')}
                className="rounded-xl bg-[var(--color-primary)] px-6 py-3 text-base font-bold text-white hover:bg-[var(--color-primary-dark)] transition-colors cursor-pointer"
              >
                Browse All Tasks
              </button>
              <button
                onClick={() => navigate('/')}
                className="rounded-xl border-2 border-[var(--color-border)] px-6 py-3 text-base font-bold text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] transition-colors cursor-pointer"
              >
                Go Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const categoryBadge = categoryBadges[service.category] || {
    label: service.category,
    color: 'bg-gray-50 text-gray-700 border-gray-200',
  };

  const isFav = isFavourite(service.id);
  const feedback = getFeedback(service.id);

  return (
    <div className="min-h-screen bg-[var(--color-surface)] py-10 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        {/* Navigation Breadcrumb / Back button */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[var(--color-border)] bg-white px-4 py-2 text-sm sm:text-base font-bold text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-colors shadow-2xs cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to previous page
          </button>

          <Link
            to="/explore"
            className="text-sm sm:text-base font-bold text-[var(--color-primary)] hover:underline flex items-center gap-1.5"
          >
            Choose another task
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Selected Task Header Card */}
        <div className="rounded-3xl border-2 border-[var(--color-border)] bg-white p-7 sm:p-10 shadow-xs mb-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 flex-wrap mb-4">
                <span
                  className={`inline-block px-3.5 py-1 rounded-full text-xs sm:text-sm font-bold border ${categoryBadge.color}`}
                >
                  {categoryBadge.label}
                </span>
                <span className="text-xs sm:text-sm text-[var(--color-text-secondary)] font-medium">
                  Task ID: <code className="bg-gray-100 px-2 py-0.5 rounded text-xs font-mono font-semibold">{service.id}</code>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--color-text-primary)] tracking-tight">
                {service.name}
              </h1>

              <p className="mt-3 text-lg sm:text-xl text-[var(--color-text-secondary)] leading-relaxed">
                {service.description}
              </p>
            </div>

            {/* Favorite toggle button */}
            <button
              onClick={() => toggleFavourite(service.id)}
              className={`p-3 rounded-2xl border-2 transition-colors shrink-0 cursor-pointer ${
                isFav
                  ? 'border-rose-300 bg-rose-50 text-rose-500'
                  : 'border-[var(--color-border)] bg-white text-[var(--color-text-secondary)] hover:text-rose-500 hover:border-rose-300'
              }`}
              title={isFav ? 'Remove from favourites' : 'Save to favourites'}
              aria-label={isFav ? 'Remove from favourites' : 'Save to favourites'}
            >
              <Heart className="h-6 w-6" fill={isFav ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* Recommended Portal Card */}
        <div className="rounded-3xl border-3 border-[var(--color-primary)]/30 bg-white p-8 sm:p-12 shadow-md mb-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-2.5 bg-[var(--color-primary)]"></div>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--color-primary)] mb-3">
            <CheckCircle className="h-5 w-5" />
            Recommended Portal For This Task
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b-2 border-[var(--color-border)]">
            <div>
              <div className="flex items-baseline gap-3 flex-wrap">
                <h2 className="text-4xl sm:text-5xl font-black text-[var(--color-primary)] tracking-tight">
                  {service.portal.name}
                </h2>
                <span className="text-lg sm:text-xl font-bold text-[var(--color-text-secondary)]">
                  ({service.portal.fullName})
                </span>
              </div>
              <p className="mt-3 text-base sm:text-lg text-[var(--color-text-primary)] leading-relaxed font-normal">
                {service.portal.description}
              </p>
            </div>
          </div>

          {/* Why this portal is recommended */}
          <div className="py-8 border-b-2 border-[var(--color-border)]">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2.5 mb-3">
              <HelpCircle className="h-5 w-5 text-[var(--color-primary)]" />
              Why this portal is recommended
            </h3>
            <p className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-relaxed">
              At Lovely Professional University, <strong className="text-[var(--color-text-primary)] font-bold">{service.name}</strong> is managed within the{' '}
              <strong className="text-[var(--color-text-primary)] font-bold">{service.portal.fullName} ({service.portal.name})</strong> portal.
              Navigating here directly prevents searching through unrelated university systems and eliminates the 4-minute hesitation cycle.
            </p>
          </div>

          {/* What you can do here */}
          <div className="py-8 border-b-2 border-[var(--color-border)]">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2.5 mb-4">
              <Layers className="h-5 w-5 text-[var(--color-primary)]" />
              What you can do in this portal
            </h3>
            <ul className="grid gap-3 sm:grid-cols-2">
              {service.portal.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-base text-[var(--color-text-secondary)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--color-primary)] shrink-0"></span>
                  <span className="font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Step-by-Step Instructions */}
          {service.instructions && service.instructions.length > 0 && (
            <div className="py-8 border-b-2 border-[var(--color-border)]">
              <h3 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2.5 mb-4">
                <ListOrdered className="h-5 w-5 text-[var(--color-primary)]" />
                Step-by-step instructions
              </h3>
              <ol className="space-y-3.5">
                {service.instructions.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-4 text-base text-[var(--color-text-secondary)]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-light)] text-sm font-black text-[var(--color-primary)]">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed font-normal">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Link Verification Status Alert */}
          <div className="my-8 rounded-2xl border-2 border-amber-200 bg-amber-50/70 p-5 sm:p-6">
            <div className="flex items-start gap-3.5">
              <AlertTriangle className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-amber-900">
                  {service.verified ? 'Verified University Link' : 'Unverified Portal Link Notice'}
                </h4>
                <p className="mt-1.5 text-sm sm:text-base text-amber-800 leading-relaxed">
                  {service.verified
                    ? 'This URL has been verified with official university systems.'
                    : 'This portal destination URL has not been officially validated by LPU administration. Please always ensure you are logging into verified Lovely Professional University domains before entering your student credentials.'}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-amber-900 font-mono font-bold">
                  Destination URL: {service.portal.url}
                </p>
              </div>
            </div>
          </div>

          {/* Action Button: Go to Portal */}
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-5">
            <a
              href={service.portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-2xl bg-[var(--color-primary)] px-10 py-4 text-lg font-bold text-white shadow-md hover:bg-[var(--color-primary-dark)] hover:shadow-lg transition-all cursor-pointer"
            >
              Go to {service.portal.name}
              <ExternalLink className="h-5 w-5" />
            </a>

            <Link
              to="/explore"
              className="text-sm sm:text-base font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors"
            >
              Looking for something else? Choose another task
            </Link>
          </div>
        </div>

        {/* Feedback Section */}
        <div className="rounded-3xl border-2 border-[var(--color-border)] bg-white p-7 sm:p-10 shadow-xs">
          <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-4">
            Did this recommendation solve your problem?
          </h3>
          <FeedbackForm
            serviceId={service.id}
            onSubmit={submitFeedback}
            existingFeedback={feedback}
          />
        </div>
      </div>
    </div>
  );
}
