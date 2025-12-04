'use client';

import { useFavorites } from '@/hooks/useFavorites';
import { cn } from '@/lib/utils';

interface FavoriteButtonProps {
  slug: string;
  className?: string;
  showLabel?: boolean;
}

export function FavoriteButton({
  slug,
  className,
  showLabel = false,
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(slug);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(slug);
      }}
      className={cn(
        'group inline-flex items-center gap-2 p-2 rounded-full transition-all duration-300',
        'hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/30',
        className
      )}
      aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
      title={favorited ? 'Remove from favorites' : 'Add to favorites'}
    >
      <svg
        className={cn(
          'w-5 h-5 transition-all duration-300',
          favorited
            ? 'fill-red-500 text-red-500 scale-110'
            : 'fill-none text-muted-foreground group-hover:text-red-400 group-hover:scale-110'
        )}
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
      {showLabel && (
        <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
          {favorited ? 'Saved' : 'Save'}
        </span>
      )}
    </button>
  );
}
