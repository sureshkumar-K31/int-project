import { Heart } from 'lucide-react';

interface FavouriteButtonProps {
  isFavourite: boolean;
  onToggle: () => void;
  size?: 'sm' | 'md';
}

export default function FavouriteButton({
  isFavourite,
  onToggle,
  size = 'md',
}: FavouriteButtonProps) {
  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  const buttonSize = size === 'sm' ? 'h-7 w-7' : 'h-9 w-9';

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
      className={`${buttonSize} inline-flex items-center justify-center rounded-full transition-all duration-200 active:scale-90 ${
        isFavourite
          ? 'text-[var(--color-primary)] hover:text-[var(--color-primary-dark)]'
          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]'
      }`}
    >
      <Heart
        className={`${iconSize} transition-transform duration-200 ${
          isFavourite ? 'scale-110' : 'scale-100'
        }`}
        fill={isFavourite ? 'currentColor' : 'none'}
        strokeWidth={isFavourite ? 2 : 1.5}
      />
    </button>
  );
}
