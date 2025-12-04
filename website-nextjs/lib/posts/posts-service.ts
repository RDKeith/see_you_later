import * as fs from 'fs';
import * as path from 'path';
import type { Post, PaginatedPosts } from './types';
import { extractCategories } from './categories';

const POSTS_DIRECTORY = path.join(process.cwd(), 'public/posts');
const WORDS_PER_MINUTE = 200;

/**
 * Generate URL-safe slug from filename
 */
export function generateSlug(filename: string): string {
  return filename
    .replace('.txt', '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

/**
 * Generate title from filename
 */
export function generateTitle(filename: string): string {
  return filename.replace('.txt', '');
}

/**
 * Generate excerpt from content
 */
export function generateExcerpt(content: string, length: number = 200): string {
  const cleaned = content.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= length) {
    return cleaned;
  }
  // Find the last space before the limit to avoid cutting words
  const truncated = cleaned.substring(0, length);
  const lastSpace = truncated.lastIndexOf(' ');
  return truncated.substring(0, lastSpace) + '...';
}

/**
 * Calculate word count
 */
export function calculateWordCount(content: string): number {
  return content.split(/\s+/).filter(word => word.length > 0).length;
}

/**
 * Calculate reading time in minutes
 */
export function calculateReadingTime(wordCount: number): number {
  return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
}

/**
 * Parse a single post file into a Post object
 */
function parsePostFile(filename: string): Post {
  const filePath = path.join(POSTS_DIRECTORY, filename);
  const content = fs.readFileSync(filePath, 'utf8');
  const slug = generateSlug(filename);
  const title = generateTitle(filename);
  const wordCount = calculateWordCount(content);

  return {
    slug,
    title,
    content,
    excerpt: generateExcerpt(content),
    categories: extractCategories(slug, content),
    wordCount,
    readingTime: calculateReadingTime(wordCount),
  };
}

/**
 * Get all posts with full metadata
 */
export function getAllPosts(): Post[] {
  const filenames = fs.readdirSync(POSTS_DIRECTORY);
  const posts = filenames
    .filter(f => f.endsWith('.txt'))
    .map(parsePostFile);

  // Sort by title alphabetically
  return posts.sort((a, b) => a.title.localeCompare(b.title));
}

/**
 * Get a single post by slug
 */
export function getPostBySlug(slug: string): Post | null {
  const posts = getAllPosts();
  return posts.find(post => post.slug === slug) || null;
}

/**
 * Get posts by category
 */
export function getPostsByCategory(category: string): Post[] {
  const posts = getAllPosts();
  return posts.filter(post =>
    post.categories.some(c => c.toLowerCase() === category.toLowerCase())
  );
}

/**
 * Get paginated posts
 */
export function getPaginatedPosts(
  page: number = 1,
  limit: number = 9,
  category?: string,
  searchQuery?: string
): PaginatedPosts {
  let posts = getAllPosts();

  // Filter by category if provided
  if (category) {
    posts = posts.filter(post =>
      post.categories.some(c => c.toLowerCase() === category.toLowerCase())
    );
  }

  // Filter by search query if provided (basic search)
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    posts = posts.filter(post =>
      post.title.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query)
    );
  }

  const total = posts.length;
  const totalPages = Math.ceil(total / limit);
  const startIndex = (page - 1) * limit;
  const paginatedPosts = posts.slice(startIndex, startIndex + limit);

  return {
    posts: paginatedPosts,
    total,
    page,
    limit,
    totalPages,
  };
}

/**
 * Get featured posts (random selection)
 */
export function getFeaturedPosts(count: number = 3): Post[] {
  const posts = getAllPosts();
  const shuffled = [...posts].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

/**
 * Get all unique categories from posts
 */
export function getUsedCategories(): string[] {
  const posts = getAllPosts();
  const categorySet = new Set<string>();
  posts.forEach(post => {
    post.categories.forEach(cat => categorySet.add(cat));
  });
  return Array.from(categorySet).sort();
}

/**
 * Get post count by category
 */
export function getPostCountByCategory(): Record<string, number> {
  const posts = getAllPosts();
  const counts: Record<string, number> = {};

  posts.forEach(post => {
    post.categories.forEach(cat => {
      counts[cat] = (counts[cat] || 0) + 1;
    });
  });

  return counts;
}

/**
 * Get all post slugs (for static generation)
 */
export function getAllPostSlugs(): string[] {
  return getAllPosts().map(post => post.slug);
}

/**
 * Create a mapping from slug to filename for lookups
 */
export function getSlugToFilenameMap(): Record<string, string> {
  const filenames = fs.readdirSync(POSTS_DIRECTORY);
  const map: Record<string, string> = {};

  filenames
    .filter(f => f.endsWith('.txt'))
    .forEach(filename => {
      const slug = generateSlug(filename);
      map[slug] = filename;
    });

  return map;
}
