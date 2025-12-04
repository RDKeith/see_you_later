'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useDebounce } from './useDebounce';
import type { Post } from '@/lib/posts/types';

interface SearchResult {
  post: Post;
  score: number;
}

interface UseSearchProps {
  posts: Post[];
  debounceMs?: number;
}

interface UseSearchReturn {
  query: string;
  setQuery: (query: string) => void;
  results: Post[];
  isSearching: boolean;
  clearSearch: () => void;
}

/**
 * Client-side search hook with debouncing
 * Searches across all posts with weighted scoring
 */
export function useSearch({ posts, debounceMs = 300 }: UseSearchProps): UseSearchReturn {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const debouncedQuery = useDebounce(query, debounceMs);

  // Perform search when debounced query changes
  const results = useMemo(() => {
    if (!debouncedQuery.trim()) {
      return [];
    }

    setIsSearching(true);

    const searchTerms = debouncedQuery.toLowerCase().split(/\s+/).filter(Boolean);
    const scoredResults: SearchResult[] = [];

    for (const post of posts) {
      let score = 0;
      const lowerTitle = post.title.toLowerCase();
      const lowerContent = post.content.toLowerCase();
      const lowerExcerpt = post.excerpt.toLowerCase();

      for (const term of searchTerms) {
        // Title matches (highest weight)
        if (lowerTitle.includes(term)) {
          score += 10;
          // Exact title match bonus
          if (lowerTitle === term || lowerTitle.startsWith(term + ' ')) {
            score += 15;
          }
        }

        // Excerpt matches (medium weight - first paragraph is important)
        const excerptMatches = (lowerExcerpt.match(new RegExp(term, 'g')) || []).length;
        score += excerptMatches * 5;

        // Content matches (lower weight)
        const contentMatches = (lowerContent.match(new RegExp(term, 'g')) || []).length;
        score += Math.min(contentMatches * 2, 20); // Cap at 20 to avoid long posts dominating

        // Category matches
        if (post.categories.some(cat => cat.toLowerCase().includes(term))) {
          score += 8;
        }
      }

      if (score > 0) {
        scoredResults.push({ post, score });
      }
    }

    // Sort by score descending
    scoredResults.sort((a, b) => b.score - a.score);

    setIsSearching(false);
    return scoredResults.map(r => r.post);
  }, [debouncedQuery, posts]);

  const clearSearch = useCallback(() => {
    setQuery('');
  }, []);

  // Track searching state
  useEffect(() => {
    if (query !== debouncedQuery) {
      setIsSearching(true);
    }
  }, [query, debouncedQuery]);

  return {
    query,
    setQuery,
    results,
    isSearching: isSearching && query.length > 0,
    clearSearch,
  };
}
