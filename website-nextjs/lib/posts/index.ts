// Types
export type {
  Post,
  PaginatedPosts,
  SearchIndex,
  SearchablePost,
  Category,
} from './types';

// Posts Service
export {
  getAllPosts,
  getPostBySlug,
  getPostsByCategory,
  getPaginatedPosts,
  getFeaturedPosts,
  getUsedCategories,
  getPostCountByCategory,
  getAllPostSlugs,
  getSlugToFilenameMap,
  generateSlug,
  generateTitle,
  generateExcerpt,
  calculateWordCount,
  calculateReadingTime,
} from './posts-service';

// Categories
export {
  extractCategories,
  getAllCategories,
} from './categories';

// Search
export {
  generateSearchIndex,
  searchPosts,
  getSearchSuggestions,
} from './search-index';
