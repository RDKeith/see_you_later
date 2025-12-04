'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Badge } from '@/components/ui/badge';
import { useSearch } from '@/hooks/useSearch';
import type { Post } from '@/lib/posts/types';

interface SearchDialogProps {
  posts: Post[];
}

export function SearchDialog({ posts }: SearchDialogProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { query, setQuery, results, isSearching, clearSearch } = useSearch({
    posts,
    debounceMs: 200,
  });

  // Handle keyboard shortcut (Cmd+K or Ctrl+K)
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  // Clear search when dialog closes
  useEffect(() => {
    if (!open) {
      clearSearch();
    }
  }, [open, clearSearch]);

  const handleSelect = useCallback(
    (slug: string) => {
      setOpen(false);
      router.push(`/posts/${slug}`);
    },
    [router]
  );

  return (
    <>
      {/* Search Trigger Button */}
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
        aria-label="Search writings"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <span className="hidden sm:inline">Search...</span>
        <kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 text-xs bg-muted rounded">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>

      {/* Search Dialog */}
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput
          placeholder="Search Lisa's writings..."
          value={query}
          onValueChange={setQuery}
        />
        <CommandList>
          {isSearching && (
            <div className="p-4 text-center text-muted-foreground text-sm">
              Searching...
            </div>
          )}

          {!isSearching && query.length > 0 && results.length === 0 && (
            <CommandEmpty>
              No writings found for &ldquo;{query}&rdquo;
            </CommandEmpty>
          )}

          {!isSearching && query.length === 0 && (
            <div className="p-4 text-center text-muted-foreground text-sm">
              Start typing to search across all {posts.length} writings...
            </div>
          )}

          {!isSearching && results.length > 0 && (
            <CommandGroup heading={`Found ${results.length} writing${results.length !== 1 ? 's' : ''}`}>
              {results.slice(0, 10).map((post) => (
                <CommandItem
                  key={post.slug}
                  value={post.slug}
                  onSelect={() => handleSelect(post.slug)}
                  className="flex flex-col items-start gap-1 p-3 cursor-pointer"
                >
                  <div className="flex items-center gap-2 w-full">
                    <span className="font-medium">{post.title}</span>
                    <span className="text-xs text-muted-foreground ml-auto">
                      {post.readingTime} min
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {post.categories.slice(0, 2).map((category) => (
                      <Badge
                        key={category}
                        variant="secondary"
                        className="text-xs"
                      >
                        {category}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {post.excerpt}
                  </p>
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          {!isSearching && results.length > 10 && (
            <div className="p-2 text-center text-xs text-muted-foreground border-t">
              Showing first 10 of {results.length} results
            </div>
          )}
        </CommandList>
      </CommandDialog>
    </>
  );
}
