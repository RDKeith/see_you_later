'use client';

import { SearchDialog } from './SearchDialog';
import type { Post } from '@/lib/posts/types';

interface SearchProviderProps {
  posts: Post[];
}

/**
 * Client-side search provider that wraps SearchDialog
 * Posts are passed from server components
 */
export function SearchProvider({ posts }: SearchProviderProps) {
  return <SearchDialog posts={posts} />;
}
