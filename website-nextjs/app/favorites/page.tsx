'use client';

import Link from 'next/link';
import { useFavorites } from '@/hooks/useFavorites';
import { FavoriteButton } from '@/components/blog/FavoriteButton';
import { useEffect, useState } from 'react';

interface PostData {
  slug: string;
  title: string;
  excerpt: string;
  categories: string[];
  readingTime: number;
}

export default function FavoritesPage() {
  const { favorites, favoritesCount, clearFavorites } = useFavorites();
  const [posts, setPosts] = useState<PostData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch posts data from static JSON
  useEffect(() => {
    fetch('/data/posts.json')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);

  // Filter posts that are in favorites
  const favoritePosts = posts.filter((post) => favorites.includes(post.slug));

  if (isLoading) {
    return (
      <main className="container mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">My Saved Writings</h1>
        </header>
        <div className="flex justify-center">
          <div className="animate-pulse space-y-4 w-full max-w-md">
            <div className="h-4 bg-muted rounded w-3/4 mx-auto"></div>
            <div className="h-4 bg-muted rounded w-1/2 mx-auto"></div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-12">
      {/* Page Header */}
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">My Saved Writings</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          {favoritesCount > 0
            ? `You have ${favoritesCount} saved writing${favoritesCount !== 1 ? 's' : ''}.`
            : "You haven't saved any writings yet."}
        </p>
      </header>

      {/* Empty State */}
      {favoritesCount === 0 && (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-6">
            <svg
              className="w-8 h-8 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold mb-2">No saved writings yet</h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            When you find writings that touch your heart, click the heart icon to save them here for later.
          </p>
          <Link
            href="/posts"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            Browse Writings
          </Link>
        </div>
      )}

      {/* Favorites Grid */}
      {favoritePosts.length > 0 && (
        <>
          <div className="flex justify-end mb-6">
            <button
              onClick={clearFavorites}
              className="text-sm text-muted-foreground hover:text-destructive transition-colors"
            >
              Clear all saved
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoritePosts.map((post) => (
              <article
                key={post.slug}
                className="group bg-card rounded-xl border border-border p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                {/* Categories */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {post.categories.slice(0, 2).map((category) => (
                    <span
                      key={category}
                      className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                    >
                      {category}
                    </span>
                  ))}
                </div>

                {/* Title with Favorite Button */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h2 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <FavoriteButton slug={post.slug} />
                </div>

                {/* Excerpt */}
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-xs text-muted-foreground">
                    {post.readingTime} min read
                  </span>
                  <Link
                    href={`/posts/${post.slug}`}
                    className="text-primary text-sm font-medium hover:underline"
                  >
                    Read more →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {/* Show message if we have favorites but couldn't load posts data */}
      {favoritesCount > 0 && favoritePosts.length === 0 && !isLoading && (
        <div className="text-center py-8">
          <p className="text-muted-foreground mb-4">
            Your saved writings are being loaded...
          </p>
          <Link
            href="/posts"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            Browse All Writings
          </Link>
        </div>
      )}
    </main>
  );
}
