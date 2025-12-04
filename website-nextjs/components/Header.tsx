'use client';

import Link from 'next/link';
import { SearchDialog } from './search/SearchDialog';
import { FavoritesCount } from './blog/FavoritesCount';
import type { Post } from '@/lib/posts/types';

interface HeaderProps {
  posts: Post[];
}

export default function Header({ posts }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 bg-secondary/95 backdrop-blur-sm z-50 border-b border-border">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="text-lg font-bold text-primary">
          <Link href="/">Lisa Furrow</Link>
        </div>

        <div className="flex items-center gap-4">
          {/* Search */}
          <SearchDialog posts={posts} />

          {/* Favorites */}
          <FavoritesCount />

          {/* Navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center space-x-6">
              <li>
                <Link
                  href="/"
                  className="text-foreground/80 hover:text-primary transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-foreground/80 hover:text-primary transition-colors"
                >
                  About Lisa
                </Link>
              </li>
              <li>
                <Link
                  href="/posts"
                  className="text-foreground/80 hover:text-primary transition-colors"
                >
                  Writings
                </Link>
              </li>
              <li>
                <Link
                  href="/organizations"
                  className="text-foreground/80 hover:text-primary transition-colors"
                >
                  Organizations
                </Link>
              </li>
              <li>
                <Link
                  href="/give"
                  className="text-foreground/80 hover:text-primary transition-colors"
                >
                  Give
                </Link>
              </li>
            </ul>
          </nav>

          {/* Mobile Menu Button - will be enhanced in Phase 6 */}
          <button
            className="md:hidden p-2 text-foreground/80 hover:text-primary transition-colors"
            aria-label="Open menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
