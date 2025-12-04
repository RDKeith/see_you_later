'use client';

import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';

const FAVORITES_KEY = 'lisa-furrow-favorites';

interface UseFavoritesReturn {
  favorites: string[];
  isFavorite: (slug: string) => boolean;
  toggleFavorite: (slug: string) => void;
  addFavorite: (slug: string) => void;
  removeFavorite: (slug: string) => void;
  clearFavorites: () => void;
  favoritesCount: number;
}

/**
 * Hook for managing favorite posts with localStorage persistence
 */
export function useFavorites(): UseFavoritesReturn {
  const [favorites, setFavorites] = useLocalStorage<string[]>(FAVORITES_KEY, []);

  const isFavorite = useCallback(
    (slug: string): boolean => {
      return favorites.includes(slug);
    },
    [favorites]
  );

  const addFavorite = useCallback(
    (slug: string): void => {
      setFavorites((prev) => {
        if (prev.includes(slug)) return prev;
        return [...prev, slug];
      });
    },
    [setFavorites]
  );

  const removeFavorite = useCallback(
    (slug: string): void => {
      setFavorites((prev) => prev.filter((s) => s !== slug));
    },
    [setFavorites]
  );

  const toggleFavorite = useCallback(
    (slug: string): void => {
      if (isFavorite(slug)) {
        removeFavorite(slug);
      } else {
        addFavorite(slug);
      }
    },
    [isFavorite, addFavorite, removeFavorite]
  );

  const clearFavorites = useCallback((): void => {
    setFavorites([]);
  }, [setFavorites]);

  const favoritesCount = useMemo(() => favorites.length, [favorites]);

  return {
    favorites,
    isFavorite,
    toggleFavorite,
    addFavorite,
    removeFavorite,
    clearFavorites,
    favoritesCount,
  };
}
