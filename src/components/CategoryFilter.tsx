import { categories } from '../data/services';
import {
  GraduationCap,
  CreditCard,
  BookOpen,
  Building2,
  Headphones,
  LayoutGrid,
  type LucideIcon,
} from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  CreditCard,
  BookOpen,
  Building2,
  Headphones,
};

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide flex-wrap">
      {/* All button */}
      <button
        onClick={() => onSelectCategory(null)}
        className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-sm sm:text-base font-bold transition-all duration-200 cursor-pointer ${
          selectedCategory === null
            ? 'bg-[var(--color-primary)] text-white shadow-sm'
            : 'border-2 border-[var(--color-border)] bg-white text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
        }`}
      >
        <LayoutGrid className="h-4 w-4 sm:h-5 sm:w-5" />
        All Categories
      </button>

      {/* Category buttons */}
      {categories.map((cat) => {
        const Icon = iconMap[cat.icon];
        const isSelected = selectedCategory === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-sm sm:text-base font-semibold transition-all duration-200 cursor-pointer ${
              isSelected
                ? 'bg-[var(--color-primary)] text-white shadow-sm'
                : 'border-2 border-[var(--color-border)] bg-white text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
            }`}
          >
            {Icon && <Icon className="h-4 w-4 sm:h-5 sm:w-5" />}
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
