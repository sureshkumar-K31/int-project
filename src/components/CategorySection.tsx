import {
  GraduationCap,
  CreditCard,
  BookOpen,
  Building2,
  Headphones,
  type LucideIcon,
} from 'lucide-react';
import type { CategoryInfo, Service } from '../types';
import ServiceCard from './ServiceCard';

interface CategorySectionProps {
  category: CategoryInfo;
  services: Service[];
  onSelectService?: (id: string) => void;
  onServiceClick?: (id: string) => void;
  onToggleFavourite?: (id: string) => void;
  isFavourite?: (id: string) => boolean;
}

const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  CreditCard,
  BookOpen,
  Building2,
  Headphones,
};

export default function CategorySection({
  category,
  services,
  onSelectService,
  onServiceClick,
  onToggleFavourite,
  isFavourite,
}: CategorySectionProps) {
  const Icon = iconMap[category.icon];

  if (services.length === 0) return null;

  const handleSelect = (id: string) => {
    if (onSelectService) onSelectService(id);
    else if (onServiceClick) onServiceClick(id);
  };

  return (
    <section className="mb-12">
      {/* Section header */}
      <div className="mb-5 flex items-center gap-3">
        {Icon && (
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary-light)]">
            <Icon className="h-5 w-5 text-[var(--color-primary)]" />
          </div>
        )}
        <div>
          <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">
            {category.label}
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)]">
            {category.description}
          </p>
        </div>
      </div>

      {/* Service cards grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onSelect={handleSelect}
            onToggleFavourite={onToggleFavourite}
            isFavourite={isFavourite ? isFavourite(service.id) : false}
          />
        ))}
      </div>
    </section>
  );
}
