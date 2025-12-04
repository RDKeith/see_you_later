'use client';

import Link from 'next/link';
import { useFavorites } from '@/hooks/useFavorites';

export function FavoritesCount() {
  const { favoritesCount } = useFavorites();

  return (
    <Link
      href="/favorites"
      className="relative inline-flex items-center gap-1 p-2 text-foreground/80 hover:text-primary transition-colors"
      aria-label={`View ${favoritesCount} saved writings`}
    >
      <svg
        className="w-5 h-5"
        fill={favoritesCount > 0 ? 'currentColor' : 'none'}
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
      {favoritesCount > 0 && (
        <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-4 h-4 text-xs font-bold text-primary-foreground bg-primary rounded-full">
          {favoritesCount > 9 ? '9+' : favoritesCount}
        </span>
      )}
    </Link>
  );
}
