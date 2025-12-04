import type { SearchIndex, SearchablePost, Post } from './types';
import { getAllPosts } from './posts-service';

/**
 * Generate a search index from all posts
 * This can be used to create a static JSON file at build time
 * or to initialize FlexSearch on the client
 */
export function generateSearchIndex(): SearchIndex {
  const posts = getAllPosts();

  const searchablePosts: SearchablePost[] = posts.map(post => ({
    id: post.slug,
    title: post.title,
    content: post.content,
    excerpt: post.excerpt,
    categories: post.categories,
  }));

  return { posts: searchablePosts };
}

/**
 * Simple server-side search function
 * For more advanced client-side search, use FlexSearch
 */
export function searchPosts(query: string, posts: Post[]): Post[] {
  if (!query.trim()) {
    return posts;
  }

  const searchTerms = query.toLowerCase().split(/\s+/);

  // Score each post based on matches
  const scoredPosts = posts.map(post => {
    let score = 0;
    const lowerTitle = post.title.toLowerCase();
    const lowerContent = post.content.toLowerCase();

    for (const term of searchTerms) {
      // Title matches are weighted higher
      if (lowerTitle.includes(term)) {
        score += 10;
        // Exact title match is even higher
        if (lowerTitle === term) {
          score += 20;
        }
      }

      // Content matches
      const contentMatches = (lowerContent.match(new RegExp(term, 'g')) || []).length;
      score += contentMatches * 2;

      // Category matches
      if (post.categories.some(cat => cat.toLowerCase().includes(term))) {
        score += 5;
      }
    }

    return { post, score };
  });

  // Filter posts with score > 0 and sort by score
  return scoredPosts
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(item => item.post);
}

/**
 * Get search suggestions based on post titles
 */
export function getSearchSuggestions(query: string, limit: number = 5): string[] {
  if (!query.trim()) {
    return [];
  }

  const posts = getAllPosts();
  const lowerQuery = query.toLowerCase();

  const matchingTitles = posts
    .filter(post => post.title.toLowerCase().includes(lowerQuery))
    .map(post => post.title)
    .slice(0, limit);

  return matchingTitles;
}
